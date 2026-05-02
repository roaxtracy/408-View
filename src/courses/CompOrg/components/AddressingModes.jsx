import React, { useState } from 'react';

const AddressingModesLab = () => {
    const [mode, setMode] = useState('immediate');
    
    const [step, setStep] = useState(0);

    // Dummy data for visual
    const regs = { R0: '0x0000', R1: '0x1000', R2: '0x0004' };
    const mem = {
        '0x1000': '0x2000',
        '0x1004': '0x5555',
        '0x2000': '0x9999',
    };

    const modesInfo = {
        'immediate': {
            name: '立即寻址 (Immediate)',
            instruction: 'MOV R0, #0x1000',
            steps: [
                '1. 取指令: 指令字中的形式地址 A 即为操作数。',
                '2. 获得操作数 = 0x1000，无需访问内存。'
            ],
            ea: '无 (EA = A)',
            speed: '极快 (0次访存)'
        },
        'direct': {
            name: '直接寻址 (Direct)',
            instruction: 'MOV R0, [0x1000]',
            steps: [
                '1. 取指令: 形式地址 A = 0x1000。',
                '2. 计算有效地址 EA = A = 0x1000。',
                '3. 访问内存: 操作数 = Mem[0x1000] = 0x2000。'
            ],
            ea: 'EA = A',
            speed: '中等 (1次访存)'
        },
        'indirect': {
            name: '间接寻址 (Indirect)',
            instruction: 'MOV R0, @[0x1000]',
            steps: [
                '1. 取指令: 形式地址 A = 0x1000。',
                '2. 第一次访存: 获取有效地址 EA = Mem[0x1000] = 0x2000。',
                '3. 第二次访存: 获取操作数 = Mem[0x2000] = 0x9999。'
            ],
            ea: 'EA = Mem[A]',
            speed: '慢 (2次访存)'
        },
        'register': {
            name: '寄存器寻址 (Register)',
            instruction: 'MOV R0, R1',
            steps: [
                '1. 取指令: 指令给出寄存器编号 R1。',
                '2. 访问寄存器堆: 操作数 = Reg[R1] = 0x1000。'
            ],
            ea: '无',
            speed: '快 (0次访存，访问CPU内部)'
        },
        'reg-indirect': {
            name: '寄存器间接寻址 (Reg Indirect)',
            instruction: 'MOV R0, [R1]',
            steps: [
                '1. 取指令: 指令给出寄存器编号 R1。',
                '2. 访问寄存器堆: 获取有效地址 EA = Reg[R1] = 0x1000。',
                '3. 访问内存: 获取操作数 = Mem[0x1000] = 0x2000。'
            ],
            ea: 'EA = Reg[Ri]',
            speed: '中等 (1次访存)'
        },
        'indexed': {
            name: '变址/基址寻址 (Indexed/Base)',
            instruction: 'MOV R0, 0x1000(R2)',
            steps: [
                '1. 取指令: 形式地址 A = 0x1000，变址寄存器 R2。',
                '2. 访问寄存器堆: Reg[R2] = 0x0004。',
                '3. ALU 计算: EA = A + Reg[R2] = 0x1004。',
                '4. 访问内存: 操作数 = Mem[0x1004] = 0x5555。'
            ],
            ea: 'EA = A + Reg[Ri]',
            speed: '中等偏慢 (ALU加法 + 1次访存)'
        }
    };

    const currentMode = modesInfo[mode];

    const nextStep = () => {
        if (step < currentMode.steps.length) {
            setStep(step + 1);
        }
    };

    const resetStep = () => setStep(0);

    return (
        <div className="lab-module animate-fade-in">
            <div className="card glass-card" style={{ padding: '30px' }}>
                <h3 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>指令寻址方式 (Addressing Modes)</h3>
                <p className="description" style={{ marginBottom: '24px' }}>
                    探索 CPU 如何通过不同的寻址方式来计算有效地址 (EA) 并获取操作数。重点观察<b>访存次数</b>和<b>数据流向</b>。
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '24px' }}>
                    
                    {/* Sidebar Controls */}
                    <div className="glass-card" style={{ padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <h4 style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>选择寻址方式</h4>
                        {Object.keys(modesInfo).map(k => (
                            <button 
                                key={k}
                                className={`btn-outline ${mode === k ? 'active' : ''}`}
                                style={{ 
                                    textAlign: 'left', padding: '10px', 
                                    background: mode === k ? 'var(--primary)' : 'transparent',
                                    color: mode === k ? '#000' : 'var(--text-main)',
                                    borderColor: mode === k ? 'var(--primary)' : 'var(--glass-border)'
                                }}
                                onClick={() => { setMode(k); setStep(0); }}
                            >
                                {modesInfo[k].name}
                            </button>
                        ))}
                    </div>

                    {/* Main Visualizer */}
                    <div className="visualizer glass-card" style={{ padding: '24px', borderRadius: '12px', position: 'relative' }}>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
                            <div>
                                <div style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', marginBottom: '4px' }}>当前指令:</div>
                                <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '2rem', color: 'var(--text-main)', letterSpacing: '1px' }}>
                                    {currentMode.instruction}
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>有效地址 (EA)</div>
                                <div style={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}>{currentMode.ea}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>访存开销</div>
                                <div style={{ color: 'var(--accent-rose)', fontWeight: 'bold' }}>{currentMode.speed}</div>
                            </div>
                        </div>

                        {/* Interactive Hardware Block Diagram */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', height: '250px', marginBottom: '20px' }}>
                            
                            {/* CPU / Instruction Register */}
                            <div style={{ border: '2px dashed var(--glass-border)', borderRadius: '8px', padding: '16px', position: 'relative' }}>
                                <h4 style={{ color: 'var(--text-muted)', textAlign: 'center' }}>指令寄存器 (IR)</h4>
                                <div style={{ 
                                    marginTop: '20px', background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '4px', textAlign: 'center',
                                    border: step > 0 ? '1px solid var(--primary)' : 'none',
                                    boxShadow: step > 0 ? '0 0 10px var(--primary)' : 'none'
                                }}>
                                    {currentMode.instruction.split(' ')[1]}
                                </div>
                                <h4 style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '30px' }}>通用寄存器 (GPR)</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '10px' }}>
                                    {Object.entries(regs).map(([k, v]) => {
                                        const isTarget = (mode === 'register' || mode === 'reg-indirect') && k === 'R1' && step >= 2;
                                        const isIndex = mode === 'indexed' && k === 'R2' && step >= 2;
                                        const highlight = isTarget || isIndex;
                                        return (
                                            <div key={k} style={{ 
                                                display: 'flex', justifyContent: 'space-between', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '4px',
                                                border: highlight ? '1px solid var(--accent-gold)' : '1px solid transparent',
                                                color: highlight ? 'var(--accent-gold)' : 'var(--text-main)'
                                            }}>
                                                <span>{k}</span><span style={{ fontFamily: 'monospace' }}>{v}</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* ALU / Address Logic */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                {mode === 'indexed' && step >= 3 ? (
                                    <div className="pulse" style={{ 
                                        width: '80px', height: '80px', background: 'rgba(0,229,255,0.2)', border: '2px solid var(--accent-cyan)',
                                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexDirection: 'column'
                                    }}>
                                        <b style={{ color: 'var(--accent-cyan)' }}>ALU</b>
                                        <span style={{ fontSize: '0.8rem' }}>+ ADD</span>
                                    </div>
                                ) : (
                                    <div style={{ color: 'var(--glass-border)', fontSize: '2rem' }}>⟶</div>
                                )}
                            </div>

                            {/* Main Memory */}
                            <div style={{ border: '2px dashed var(--glass-border)', borderRadius: '8px', padding: '16px' }}>
                                <h4 style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '20px' }}>主存储器 (Main Memory)</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    {Object.entries(mem).map(([addr, data]) => {
                                        let highlight = false;
                                        if (mode === 'direct' && step >= 3 && addr === '0x1000') highlight = true;
                                        if (mode === 'indirect' && step === 2 && addr === '0x1000') highlight = true;
                                        if (mode === 'indirect' && step >= 3 && addr === '0x2000') highlight = true;
                                        if (mode === 'reg-indirect' && step >= 3 && addr === '0x1000') highlight = true;
                                        if (mode === 'indexed' && step >= 4 && addr === '0x1004') highlight = true;

                                        return (
                                            <div key={addr} style={{ 
                                                display: 'flex', justifyContent: 'space-between', background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '4px',
                                                border: highlight ? '1px solid var(--accent-rose)' : '1px solid transparent',
                                                boxShadow: highlight ? '0 0 15px rgba(255,42,95,0.4)' : 'none',
                                                color: highlight ? 'var(--accent-rose)' : 'var(--text-main)',
                                                transition: 'all 0.3s'
                                            }}>
                                                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>[{addr}]</span>
                                                <span style={{ fontFamily: 'monospace' }}>{data}</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Controls & Steps Log */}
                        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '16px', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <h4 style={{ color: 'var(--primary)', margin: 0 }}>执行步骤演示</h4>
                                <div>
                                    <button className="btn-outline" onClick={resetStep} style={{ padding: '6px 12px', fontSize: '0.8rem', marginRight: '8px' }}>重置 (Reset)</button>
                                    <button className="btn-primary" onClick={nextStep} disabled={step >= currentMode.steps.length} style={{ padding: '6px 16px', fontSize: '0.8rem' }}>下一步 (Next Step)</button>
                                </div>
                            </div>
                            <div style={{ minHeight: '60px', color: 'var(--text-main)' }}>
                                {step === 0 ? <span style={{ color: 'var(--text-muted)' }}>点击“下一步”开始寻址过程分析...</span> : (
                                    <div className="animate-fade-in" style={{ fontSize: '1.1rem', color: 'var(--accent-gold)' }}>
                                        {currentMode.steps[step - 1]}
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddressingModesLab;
