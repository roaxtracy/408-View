import React, { useState, useEffect, useRef } from 'react';

const BusArbiterLab = () => {
    const [mode, setMode] = useState('daisy'); // 'daisy', 'poll', 'independent', 'dma'
    const [reqs, setReqs] = useState({ A: false, B: false, C: false });
    
    const [busState, setBusState] = useState('IDLE'); // IDLE, ARBITRATING, TRANSFERRING
    const [grantTo, setGrantTo] = useState(null);
    const [pollCount, setPollCount] = useState(0);
    const [log, setLog] = useState([]);

    const timersRef = useRef([]);

    const addLog = (msg, type='info') => {
        setLog(prev => [...prev.slice(-4), { msg, type }]);
    };

    const clearAllTimers = () => {
        timersRef.current.forEach(t => clearTimeout(t));
        timersRef.current = [];
    };

    useEffect(() => {
        return () => clearAllTimers();
    }, []);

    const toggleReq = (dev) => {
        if (busState === 'IDLE' && mode !== 'dma') {
            setReqs(prev => ({ ...prev, [dev]: !prev[dev] }));
        }
    };

    const handleRequest = () => {
        if (!reqs.A && !reqs.B && !reqs.C) {
            addLog("!! 请至少让一个设备发起请求 (BR)", 'error');
            return;
        }
        
        setBusState('ARBITRATING');
        setGrantTo(null);
        setPollCount(0);
        addLog(`开始总线仲裁: 模式 [${mode}]`);

        // Capture current requests to avoid stale closures
        const currentReqs = { ...reqs };

        if (mode === 'daisy') {
            const t1 = setTimeout(() => {
                addLog("BG 信号到达 Device A...");
                if (currentReqs.A) {
                    addLog("Device A 截获 BG 信号，获得总线权!", 'success');
                    setGrantTo('A');
                    setBusState('TRANSFERRING');
                } else {
                    const t2 = setTimeout(() => {
                        addLog("BG 信号透传至 Device B...");
                        if (currentReqs.B) {
                            addLog("Device B 截获 BG 信号，获得总线权!", 'success');
                            setGrantTo('B');
                            setBusState('TRANSFERRING');
                        } else {
                            const t3 = setTimeout(() => {
                                addLog("BG 信号透传至 Device C...");
                                if (currentReqs.C) {
                                    addLog("Device C 截获 BG 信号，获得总线权!", 'success');
                                    setGrantTo('C');
                                    setBusState('TRANSFERRING');
                                } else {
                                    setBusState('IDLE');
                                }
                            }, 800);
                            timersRef.current.push(t3);
                        }
                    }, 800);
                    timersRef.current.push(t2);
                }
            }, 800);
            timersRef.current.push(t1);
            
        } else if (mode === 'poll') {
            let currentPoll = 0;
            const stepPoll = () => {
                setPollCount(currentPoll);
                addLog(`总线控制器轮询计数: ${currentPoll}`);
                
                const targetDev = currentPoll === 0 ? 'A' : (currentPoll === 1 ? 'B' : 'C');
                
                if (currentReqs[targetDev]) {
                    addLog(`Device ${targetDev} 的地址线与计数器匹配，获得总线权!`, 'success');
                    setGrantTo(targetDev);
                    setBusState('TRANSFERRING');
                } else {
                    currentPoll++;
                    if (currentPoll > 2) {
                        setBusState('IDLE');
                    } else {
                        const t = setTimeout(stepPoll, 1000);
                        timersRef.current.push(t);
                    }
                }
            };
            const t0 = setTimeout(stepPoll, 800);
            timersRef.current.push(t0);

        } else if (mode === 'independent') {
            const t1 = setTimeout(() => {
                addLog("总线控制器分析独立请求 BR0, BR1, BR2...");
                const winner = currentReqs.A ? 'A' : (currentReqs.B ? 'B' : 'C');
                
                const t2 = setTimeout(() => {
                    addLog(`控制器通过专属 BG 专线直接授权给 Device ${winner}`, 'success');
                    setGrantTo(winner);
                    setBusState('TRANSFERRING');
                }, 800);
                timersRef.current.push(t2);
            }, 800);
            timersRef.current.push(t1);

        } else if (mode === 'dma') {
            addLog("CPU 收到 DMA 请求 (HRQ)...");
            const t1 = setTimeout(() => {
                addLog("CPU 完成当前总线周期，放弃总线控制权 (HLDA)", 'success');
                setGrantTo('DMA');
                setBusState('TRANSFERRING');
                addLog("DMA 控制器开始进行 存储器 <-> I/O 块数据直传!", 'success');
            }, 1500);
            timersRef.current.push(t1);
        }
    };

    const resetBus = () => {
        clearAllTimers();
        setBusState('IDLE');
        setGrantTo(null);
        setReqs({ A: false, B: false, C: false });
        setLog([]);
    };

    const handleModeChange = (e) => {
        setMode(e.target.value);
        resetBus();
    };

    return (
        <div className="lab-module animate-fade-in">
            <div className="card glass-card" style={{ padding: '30px' }}>
                <h3 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>总线仲裁与 DMA 机制 (Bus Arbitration)</h3>
                <p className="description" style={{ marginBottom: '24px' }}>
                    观察多个外部设备竞争共享总线时，中央总线控制器如何分配使用权。已修复 React 异步闭包带来的仲裁状态冲突 Bug。
                </p>

                <div className="controls glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', background: 'rgba(0,0,0,0.3)' }}>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>仲裁模式 (Mode)</label>
                            <select 
                                value={mode} 
                                onChange={handleModeChange}
                                style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', padding: '8px 12px', borderRadius: '4px', outline: 'none' }}
                                disabled={busState !== 'IDLE'}
                            >
                                <option value="daisy">链式查询 (Daisy Chaining)</option>
                                <option value="poll">计数器定时查询 (Polling)</option>
                                <option value="independent">独立请求 (Independent)</option>
                                <option value="dma">DMA 块直传 (Direct Memory Access)</option>
                            </select>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        {busState === 'TRANSFERRING' || busState === 'ARBITRATING' ? (
                            <button className="btn-primary" style={{ background: 'var(--accent-rose)', borderColor: 'var(--accent-rose)' }} onClick={resetBus}>释放总线 / 强行重置 (Reset)</button>
                        ) : (
                            <button className="btn-primary" onClick={handleRequest} disabled={busState === 'ARBITRATING'}>
                                {mode === 'dma' ? '发起 DMA 请求' : '启动总线仲裁 (Start)'}
                            </button>
                        )}
                    </div>
                </div>

                <div className="bus-visualizer" style={{ position: 'relative', height: '350px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '20px', overflow: 'hidden' }}>
                    
                    {/* The Main Bus */}
                    <div className={`main-bus ${busState === 'TRANSFERRING' ? 'active pulse' : ''}`} style={{ 
                        position: 'absolute', top: '160px', left: '40px', right: '40px', height: '24px', 
                        background: busState === 'TRANSFERRING' ? 'var(--primary)' : 'rgba(255,255,255,0.1)', 
                        borderTop: `2px solid ${busState === 'TRANSFERRING' ? '#fff' : 'var(--text-muted)'}`,
                        borderBottom: `2px solid ${busState === 'TRANSFERRING' ? '#fff' : 'var(--text-muted)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: busState === 'TRANSFERRING' ? '#000' : 'var(--text-muted)',
                        fontWeight: 'bold', transition: 'all 0.3s', boxShadow: busState === 'TRANSFERRING' ? '0 0 20px var(--primary)' : 'none',
                        zIndex: 1
                    }}>
                        {busState === 'TRANSFERRING' ? 'DATA / ADDRESS / CONTROL BUS (BUSY)' : 'SYSTEM BUS (IDLE)'}
                    </div>

                    {/* Bus Controller / CPU */}
                    <div className="controller" style={{ 
                        position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)',
                        background: mode === 'dma' ? 'var(--accent-rose)' : 'var(--accent-gold)', border: '1px solid #fff', 
                        padding: '16px 24px', borderRadius: '8px', color: '#000', fontWeight: 'bold', zIndex: 2,
                        boxShadow: '0 0 15px rgba(255,255,255,0.2)'
                    }}>
                        {mode === 'dma' ? (busState === 'TRANSFERRING' ? 'CPU (已让出总线 HLDA)' : 'CPU (正常执行)') : '总线控制器 (Bus Arbiter)'}
                        {mode === 'poll' && busState === 'ARBITRATING' && (
                            <div style={{ background: '#000', color: 'var(--accent-gold)', padding: '4px', marginTop: '8px', borderRadius: '4px', textAlign: 'center', fontFamily: 'monospace' }}>
                                Count: {pollCount}
                            </div>
                        )}
                    </div>

                    {/* Devices */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', position: 'absolute', bottom: '20px', width: '100%', left: 0 }}>
                        {['A', 'B', 'C'].map((dev) => {
                            const isReq = reqs[dev];
                            const isGranted = grantTo === dev;
                            
                            return (
                                <div key={dev} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
                                    <div style={{ 
                                        width: '4px', height: '60px', 
                                        background: isGranted ? 'var(--primary)' : 'rgba(255,255,255,0.2)',
                                        boxShadow: isGranted ? '0 0 10px var(--primary)' : 'none',
                                        transition: 'all 0.3s'
                                    }}></div>
                                    
                                    <div 
                                        onClick={() => toggleReq(dev)}
                                        style={{ 
                                            background: isGranted ? 'var(--primary)' : 'rgba(0,0,0,0.8)', 
                                            border: `2px solid ${isReq ? 'var(--accent-cyan)' : 'var(--glass-border)'}`, 
                                            padding: '16px 24px', borderRadius: '8px', color: isGranted ? '#000' : 'white',
                                            cursor: busState === 'IDLE' && mode !== 'dma' ? 'pointer' : 'default',
                                            boxShadow: isReq && !isGranted ? '0 0 15px var(--accent-cyan)' : (isGranted ? '0 0 20px var(--primary)' : 'none'),
                                            transition: 'all 0.3s',
                                            opacity: mode === 'dma' && dev !== 'A' ? 0.3 : 1
                                        }}
                                    >
                                        <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '8px' }}>
                                            {mode === 'dma' && dev === 'A' ? 'DMA 控制器' : `外部设备 ${dev}`}
                                        </div>
                                        {mode !== 'dma' && (
                                            <div style={{ fontSize: '0.8rem', color: isGranted ? '#000' : (isReq ? 'var(--accent-cyan)' : 'var(--text-muted)') }}>
                                                {isReq ? '状态: 已发请求 (BR)' : '状态: 无请求'}
                                            </div>
                                        )}
                                        {isGranted && <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginTop: '4px' }}>BSY=1 正在传数据</div>}
                                    </div>
                                    {mode !== 'dma' && busState === 'IDLE' && (
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>点击发起请求</div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="log-panel" style={{ marginTop: '24px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '16px', minHeight: '130px', fontFamily: "'Share Tech Mono', monospace" }}>
                    <h4 style={{ color: 'var(--text-muted)', marginBottom: '12px', fontSize: '0.9rem' }}>总线状态日志 (Log)</h4>
                    {log.map((l, i) => (
                        <div key={i} style={{ 
                            color: l.type === 'error' ? 'var(--accent-rose)' : (l.type === 'success' ? 'var(--accent-cyan)' : 'var(--text-main)'),
                            marginBottom: '6px', fontSize: '1rem'
                        }}>
                            {`> ${l.msg}`}
                        </div>
                    ))}
                    {log.length === 0 && <div style={{ color: 'var(--text-muted)' }}>等待操作...</div>}
                </div>

            </div>
        </div>
    );
};

export default BusArbiterLab;
