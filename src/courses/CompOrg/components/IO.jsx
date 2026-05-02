import React, { useState, useEffect, useRef } from 'react';

const IOLab = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [isHandlingInterrupt, setIsHandlingInterrupt] = useState(false);
    const [pc, setPc] = useState(0x1000);
    const [stack, setStack] = useState([]);
    const [logs, setLogs] = useState([]);
    const [devState, setDevState] = useState('IDLE'); // 'IDLE' or 'IRQ'
    
    // Use ref to keep track of the latest state inside setInterval
    const stateRef = useRef({ isRunning, isHandlingInterrupt, pc, stack });

    useEffect(() => {
        stateRef.current = { isRunning, isHandlingInterrupt, pc, stack };
    }, [isRunning, isHandlingInterrupt, pc, stack]);

    const hex = (val) => '0x' + val.toString(16).toUpperCase().padStart(4, '0');

    const addLog = (msg, type = 'main', currentPc) => {
        setLogs(prev => [...prev, { id: Date.now() + Math.random(), msg, type, pc: currentPc }]);
    };

    // Main Simulation Loop
    useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setInterval(() => {
                const s = stateRef.current;
                
                if (!s.isHandlingInterrupt) {
                    addLog('执行主程序指令...', 'main', s.pc);
                    setPc(p => p + 4);
                } else {
                    addLog('执行中断服务程序(ISR)指令...', 'irq', s.pc);
                    setPc(p => p + 4);
                    
                    // Randomly finish ISR
                    if (Math.random() > 0.8 && s.pc > 0x8010) {
                        returnFromInterrupt();
                    }
                }
            }, 1500);
        }
        return () => clearInterval(timer);
    }, [isRunning]);

    const triggerInterrupt = () => {
        if (stateRef.current.isHandlingInterrupt || !stateRef.current.isRunning) return;
        
        setDevState('IRQ');
        addLog('==> 外部设备发出中断请求 (INTR)', 'sys', stateRef.current.pc);

        setTimeout(() => {
            const s = stateRef.current;
            setIsHandlingInterrupt(true);
            addLog('硬件关中断 (IF=0)', 'sys', s.pc);
            
            // Push to stack
            const newStack = [...s.stack, `PSW=[USR] IF=1`, `PC=${hex(s.pc)}`];
            setStack(newStack);
            addLog('保护现场：压栈 PSW, PC', 'sys', s.pc);
            
            setPc(0x8000);
            addLog(`进入中断隐指令：跳转到 ISR (0x8000)`, 'sys', 0x8000);
        }, 1000);
    };

    const returnFromInterrupt = () => {
        addLog('<== 中断服务完成，准备返回 (IRET)', 'sys', stateRef.current.pc);
        setDevState('IDLE');

        setTimeout(() => {
            const s = stateRef.current;
            if (s.stack.length < 2) return;
            
            const poppedPcStr = s.stack[s.stack.length - 1];
            const poppedPswStr = s.stack[s.stack.length - 2];
            
            const restoredPc = parseInt(poppedPcStr.split('=')[1], 16);
            
            setStack(prev => prev.slice(0, -2)); // Pop two items
            setPc(restoredPc);
            
            addLog(`恢复现场：弹栈恢复 ${poppedPswStr}, ${poppedPcStr}`, 'sys', restoredPc);
            
            setIsHandlingInterrupt(false);
            addLog('硬件开中断 (IF=1)，返回主程序', 'sys', restoredPc);
        }, 1000);
    };

    const handleStart = () => {
        if (isRunning) return;
        setLogs([]);
        setPc(0x1000);
        setStack([]);
        setIsHandlingInterrupt(false);
        setIsRunning(true);
        addLog('系统启动...', 'sys', 0x1000);
    };

    const handleReset = () => {
        setIsRunning(false);
        setIsHandlingInterrupt(false);
        setPc(0x0000);
        setStack([]);
        setLogs([]);
        setDevState('IDLE');
    };

    // Auto-scroll timeline
    const timelineRef = useRef(null);
    useEffect(() => {
        if (timelineRef.current) {
            timelineRef.current.scrollTop = timelineRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="lab-module">
            <div className="card glass-card">
                <h3>I/O 与中断机制模拟器</h3>
                <p className="description">硬核交互式演示：程序中断方式。可视化 CPU 执行主程序与外部设备 I/O 的并行关系，以及中断现场保护与恢复机制。</p>

                <div className="io-visualizer">
                    <div className="io-controls" style={{ display: 'flex', gap: '16px', marginBottom: '24px', justifyContent: 'center' }}>
                        <button className="btn-primary" onClick={handleStart} disabled={isRunning}>运行主程序 (Main)</button>
                        <button className="btn-accent" onClick={triggerInterrupt} disabled={!isRunning || isHandlingInterrupt}>触发外部设备中断 (IRQ)</button>
                        <button className="btn-outline" onClick={handleReset}>重置</button>
                    </div>

                    <div className="io-system-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
                        
                        {/* Timeline Section */}
                        <div className="timeline-section" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '20px' }}>
                            <h4 style={{ marginBottom: '16px', color: 'var(--secondary)' }}>执行时间线 (Timeline)</h4>
                            
                            <div 
                                className="timeline-container" 
                                ref={timelineRef}
                                style={{ position: 'relative', height: '350px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}
                            >
                                {logs.length === 0 && <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '50px' }}>点击"运行主程序"开始模拟</div>}
                                
                                {logs.map((log) => (
                                    <div key={log.id} style={{
                                        padding: '8px 12px',
                                        borderRadius: '6px',
                                        fontFamily: "'Share Tech Mono', monospace",
                                        fontSize: '0.9rem',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        animation: 'fadeIn 0.3s ease-out',
                                        background: log.type === 'main' ? 'rgba(88, 166, 255, 0.1)' : log.type === 'irq' ? 'rgba(248, 81, 73, 0.1)' : 'rgba(227, 179, 65, 0.1)',
                                        borderLeft: `4px solid ${log.type === 'main' ? 'var(--primary)' : log.type === 'irq' ? 'var(--accent-rose)' : 'var(--accent-gold)'}`,
                                        marginLeft: log.type === 'irq' ? '40px' : log.type === 'sys' ? '20px' : '0'
                                    }}>
                                        <span>{log.msg}</span>
                                        <span style={{ color: 'var(--text-muted)' }}>[PC: {hex(log.pc)}]</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* System State Section */}
                        <div className="state-section" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            
                            {/* Hardware Regs */}
                            <div className="hw-regs" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '16px' }}>
                                <h4 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>CPU 状态寄存器</h4>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>PC (程序计数器)</span>
                                    <span style={{ fontFamily: "'Share Tech Mono', monospace", color: 'var(--accent-cyan)', fontWeight: 'bold' }}>{hex(pc)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>PSW (程序状态字)</span>
                                    <span style={{ fontFamily: "'Share Tech Mono', monospace", color: 'var(--accent-gold)', fontWeight: 'bold' }}>
                                        {isHandlingInterrupt ? '[SYS] IF=0' : '[USR] IF=1'}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>状态</span>
                                    <span className="status-tag" style={{ 
                                        background: isHandlingInterrupt ? 'var(--accent-rose)' : isRunning ? 'var(--primary)' : 'var(--text-muted)',
                                        padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', color: '#fff', fontWeight: 'bold'
                                    }}>
                                        {isHandlingInterrupt ? 'ISR_RUNNING' : isRunning ? 'MAIN_RUNNING' : 'IDLE'}
                                    </span>
                                </div>
                            </div>

                            {/* Stack (Interrupt Context) */}
                            <div className="stack-view" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '16px', flexGrow: 1 }}>
                                <h4 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>系统栈 (现场保护)</h4>
                                <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px', minHeight: '120px', background: 'var(--bg-deep)', border: '1px solid var(--glass-border)', padding: '8px', borderRadius: '8px' }}>
                                    {stack.length === 0 ? (
                                        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.1)', margin: 'auto' }}>[栈空]</div>
                                    ) : (
                                        stack.map((item, i) => (
                                            <div key={i} style={{
                                                background: 'rgba(255,255,255,0.05)',
                                                border: '1px solid var(--glass-border)',
                                                padding: '4px 8px',
                                                fontFamily: "'Share Tech Mono', monospace",
                                                fontSize: '0.8rem',
                                                color: 'var(--accent-gold)',
                                                textAlign: 'center'
                                            }}>{item}</div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Device Status */}
                            <div className="device-status" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                                <h4 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>外部设备</h4>
                                <div style={{ 
                                    width: '24px', height: '24px', borderRadius: '50%', margin: '0 auto 8px', transition: 'all 0.3s',
                                    background: devState === 'IRQ' ? 'var(--accent-rose)' : '#333',
                                    boxShadow: devState === 'IRQ' ? '0 0 15px var(--accent-rose)' : 'none'
                                }}></div>
                                <div style={{ fontSize: '0.8rem', color: devState === 'IRQ' ? 'var(--accent-rose)' : 'var(--text-muted)' }}>
                                    {devState === 'IRQ' ? '发送中断请求 (INTR)' : '空闲'}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IOLab;
