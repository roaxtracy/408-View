import React, { useState, useEffect } from 'react';

// MIPS 5-Stage Pipeline Simulator
const PipelineLab = () => {
    const [cycle, setCycle] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    
    // Instruction sequence
    const instructions = [
        { id: 'I1', code: 'ADD R1, R2, R3',  desc: 'R1 = R2 + R3' },
        { id: 'I2', code: 'SUB R4, R1, R5',  desc: 'R4 = R1 - R5 (Data Hazard on R1!)' },
        { id: 'I3', code: 'AND R6, R1, R7',  desc: 'R6 = R1 & R7 (Data Hazard on R1!)' },
        { id: 'I4', code: 'OR  R8, R9, R10', desc: 'R8 = R9 | R10' },
        { id: 'I5', code: 'XOR R11, R2, R3', desc: 'R11 = R2 ^ R3' }
    ];

    const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];

    // Pipeline grid logic (incorporating data hazard forwarding)
    // I1 writes R1 in WB (Cycle 5). 
    // I2 needs R1 in EX (Cycle 4). Normally stall, but with forwarding EX->EX it works.
    const getGrid = () => {
        let grid = [];
        for (let i = 0; i < instructions.length; i++) {
            let row = [];
            let startCycle = i; // I1 starts c0, I2 starts c1...
            
            for (let c = 0; c < 10; c++) {
                if (c < startCycle || c >= startCycle + 5) {
                    row.push({ state: 'empty', text: '' });
                } else {
                    const stageIdx = c - startCycle;
                    const stage = stages[stageIdx];
                    
                    let hazardType = '';
                    // Simulate Data Forwarding highlight
                    if (i === 1 && stage === 'EX' && cycle >= c) {
                        hazardType = 'forward-dest'; // Receiving forwarded data
                    }
                    if (i === 0 && stage === 'EX' && cycle >= c) {
                        hazardType = 'forward-src'; // Sending forwarded data
                    }

                    row.push({ 
                        state: 'active', 
                        text: stage,
                        hazard: hazardType
                    });
                }
            }
            grid.push(row);
        }
        return grid;
    };

    useEffect(() => {
        let timer;
        if (isPlaying && cycle < 10) {
            timer = setInterval(() => {
                setCycle(c => c + 1);
            }, 1000);
        } else if (cycle >= 10) {
            setIsPlaying(false);
        }
        return () => clearInterval(timer);
    }, [isPlaying, cycle]);

    const handleNext = () => {
        if (cycle < 10) setCycle(c => c + 1);
    };

    const handleReset = () => {
        setCycle(0);
        setIsPlaying(false);
    };

    const grid = getGrid();

    return (
        <div className="lab-module animate-fade-in">
            <div className="card glass-card">
                <h3>5段流水线与数据冒险 (5-Stage Pipeline & Data Hazards)</h3>
                <p className="description">
                    观察连续 5 条指令在流水线中的流动。特别注意 <code>I1</code> 和 <code>I2</code> 之间的<b>数据冒险 (Data Hazard)</b>。
                    系统已启用 <b>操作数旁路技术 (Data Forwarding)</b>，无需插入气泡 (Stall) 即可解决写后读 (RAW) 冲突。
                </p>

                <div className="control-panel" style={{ display: 'flex', gap: '16px', marginBottom: '20px', background: 'transparent', border: 'none', padding: 0 }}>
                    <button className="btn-primary" onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? '⏸ 暂停 (Pause)' : '▶ 自动运行 (Auto)'}
                    </button>
                    <button className="btn-accent" onClick={handleNext} disabled={isPlaying || cycle >= 10}>⏭ 单步执行 (Step)</button>
                    <button className="btn-outline" onClick={handleReset}>🔄 重置 (Reset)</button>
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>时钟周期 (Clock Cycle):</span>
                        <span style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: 'var(--primary)', fontWeight: 'bold' }}>CC {cycle}</span>
                    </div>
                </div>

                <div className="pipeline-grid" style={{ overflowX: 'auto', background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '4px' }}>
                        <thead>
                            <tr>
                                <th style={{ textAlign: 'left', color: 'var(--text-muted)', paddingBottom: '10px', width: '200px' }}>指令 (Instruction)</th>
                                {[...Array(10)].map((_, i) => (
                                    <th key={i} style={{ color: cycle >= i ? 'var(--text-main)' : 'var(--text-muted)', width: '60px', paddingBottom: '10px' }}>C{i+1}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {instructions.map((inst, i) => (
                                <tr key={inst.id}>
                                    <td style={{ padding: '8px 0' }}>
                                        <div style={{ fontFamily: "'Share Tech Mono', monospace", color: 'var(--accent-gold)' }}>{inst.id}: {inst.code}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{inst.desc}</div>
                                    </td>
                                    {grid[i].map((cell, cIdx) => {
                                        // Only show up to current cycle
                                        const isVisible = cycle >= cIdx;
                                        
                                        let bg = 'rgba(255,255,255,0.02)';
                                        let border = '1px solid transparent';
                                        let color = 'var(--text-muted)';
                                        let shadow = 'none';

                                        if (isVisible && cell.state === 'active') {
                                            bg = 'rgba(88, 166, 255, 0.1)';
                                            border = '1px solid var(--primary)';
                                            color = '#fff';
                                            
                                            if (cell.text === 'IF') bg = 'rgba(57, 211, 83, 0.15)';
                                            if (cell.text === 'ID') bg = 'rgba(248, 81, 73, 0.15)';
                                            if (cell.text === 'EX') bg = 'rgba(179, 0, 255, 0.15)';
                                            if (cell.text === 'MEM') bg = 'rgba(227, 179, 65, 0.15)';
                                            if (cell.text === 'WB') bg = 'rgba(0, 240, 255, 0.15)';

                                            // Highlight Data Forwarding
                                            if (cell.hazard === 'forward-src') {
                                                border = '2px solid var(--accent-gold)';
                                                shadow = '0 0 15px var(--accent-gold)';
                                            } else if (cell.hazard === 'forward-dest') {
                                                border = '2px dashed var(--accent-gold)';
                                                shadow = 'inset 0 0 15px rgba(255, 234, 0, 0.5)';
                                            }
                                        }

                                        return (
                                            <td key={cIdx} style={{ textAlign: 'center' }}>
                                                <div style={{ 
                                                    height: '40px', 
                                                    display: 'flex', 
                                                    alignItems: 'center', 
                                                    justifyContent: 'center',
                                                    background: bg,
                                                    border: border,
                                                    borderRadius: '6px',
                                                    color: color,
                                                    fontFamily: "'Share Tech Mono', monospace",
                                                    fontWeight: 'bold',
                                                    opacity: isVisible ? 1 : 0,
                                                    transition: 'all 0.3s',
                                                    boxShadow: shadow
                                                }}>
                                                    {isVisible ? cell.text : ''}
                                                </div>
                                            </td>
                                        )
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="hazard-legend" style={{ marginTop: '20px', display: 'flex', gap: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '20px', height: '20px', border: '2px solid var(--accent-gold)', borderRadius: '4px' }}></div>
                        <span>数据前推源 (Data Forwarding Source)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '20px', height: '20px', border: '2px dashed var(--accent-gold)', borderRadius: '4px' }}></div>
                        <span>数据前推目标 (Data Forwarding Dest)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PipelineLab;
