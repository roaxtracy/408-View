import React, { useState, useEffect } from 'react';

const MemoryManagementLab = () => {
    const [pageStream, setPageStream] = useState([7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]);
    const [frames, setFrames] = useState([null, null, null]);
    const [algo, setAlgo] = useState('LRU'); // LRU, FIFO, CLOCK
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [faults, setFaults] = useState(0);
    const [running, setRunning] = useState(false);
    const [history, setHistory] = useState([]);
    const [status, setStatus] = useState('READY');
    const [lastAction, setLastAction] = useState(null); // { type: 'HIT' | 'FAULT', page: number }
    const [lruStack, setLruStack] = useState([]); // For LRU tracking
    const [clockPointer, setClockPointer] = useState(0); // For CLOCK algo
    const [useBits, setUseBits] = useState([0, 0, 0]); // For CLOCK algo

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const reset = () => {
        setFrames([null, null, null]);
        setCurrentIndex(-1);
        setFaults(0);
        setHistory([]);
        setStatus('READY');
        setRunning(false);
        setLruStack([]);
        setClockPointer(0);
        setUseBits([0, 0, 0]);
    };

    const runSimulation = async () => {
        if (running) return;
        reset();
        setRunning(true);
        
        let currentFrames = [null, null, null];
        let currentFaults = 0;
        let currentLruStack = [];
        let currentClockPointer = 0;
        let currentUseBits = [0, 0, 0];

        for (let i = 0; i < pageStream.length; i++) {
            const page = pageStream[i];
            setCurrentIndex(i);
            setStatus(`PROCESSING_PAGE: ${page}`);
            await sleep(800);

            const hitIndex = currentFrames.indexOf(page);
            if (hitIndex !== -1) {
                // HIT
                setStatus(`PAGE_HIT: ${page} ALREADY_IN_FRAME_${hitIndex}`);
                setLastAction({ type: 'HIT', page });
                
                if (algo === 'LRU') {
                    currentLruStack = currentLruStack.filter(p => p !== page);
                    currentLruStack.push(page);
                    setLruStack([...currentLruStack]);
                } else if (algo === 'CLOCK') {
                    currentUseBits[hitIndex] = 1;
                    setUseBits([...currentUseBits]);
                }
                await sleep(600);
            } else {
                // FAULT
                currentFaults++;
                setFaults(currentFaults);
                setStatus(`PAGE_FAULT: ${page} NOT_FOUND // INITIATING_REPLACEMENT`);
                setLastAction({ type: 'FAULT', page });
                await sleep(400);

                const emptyIndex = currentFrames.indexOf(null);
                if (emptyIndex !== -1) {
                    // Fill empty frame
                    currentFrames[emptyIndex] = page;
                    if (algo === 'LRU') {
                        currentLruStack.push(page);
                        setLruStack([...currentLruStack]);
                    } else if (algo === 'CLOCK') {
                        currentUseBits[emptyIndex] = 1;
                        setUseBits([...currentUseBits]);
                    }
                } else {
                    // Replace
                    let victimIndex = -1;
                    if (algo === 'FIFO') {
                        // For simplicity, FIFO here works like a circular queue
                        // But real FIFO should track arrival. Let's use a simple version:
                        // In this lab, frames[0] is oldest for simplicity or we use a separate tracker.
                        // Actually, let's just use the history to find oldest.
                        victimIndex = (currentFaults - 1) % currentFrames.length; 
                    } else if (algo === 'LRU') {
                        const victimPage = currentLruStack.shift();
                        victimIndex = currentFrames.indexOf(victimPage);
                        currentLruStack.push(page);
                        setLruStack([...currentLruStack]);
                    } else if (algo === 'CLOCK') {
                        while (currentUseBits[currentClockPointer] === 1) {
                            currentUseBits[currentClockPointer] = 0;
                            setUseBits([...currentUseBits]);
                            currentClockPointer = (currentClockPointer + 1) % currentFrames.length;
                            setClockPointer(currentClockPointer);
                            setStatus('CLOCK_SCAN: RESETTING_USE_BIT...');
                            await sleep(400);
                        }
                        victimIndex = currentClockPointer;
                        currentClockPointer = (currentClockPointer + 1) % currentFrames.length;
                        setClockPointer(currentClockPointer);
                        currentUseBits[victimIndex] = 1;
                        setUseBits([...currentUseBits]);
                    }

                    setStatus(`REPLACING_FRAME_${victimIndex}: ${currentFrames[victimIndex]} -> ${page}`);
                    currentFrames[victimIndex] = page;
                }
                setFrames([...currentFrames]);
                await sleep(800);
            }

            setHistory(prev => [...prev, { page, frames: [...currentFrames], isFault: hitIndex === -1 }]);
            setLastAction(null);
        }

        setStatus('SIMULATION_COMPLETE');
        setRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px #10b981' }}></div>
                        <h3>内存页面置换实验室 (Paging-Sim)</h3>
                    </div>
                    <div className="badge">MEMORY MGMT // VIRTUAL STORAGE</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Page Stream Ribbon */}
                    <div className="glass-card" style={{ padding: '15px', overflow: 'hidden' }}>
                        <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '10px', letterSpacing: '1px' }}>页面引用串 // PAGE_REFERENCE_STREAM</h4>
                        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px' }}>
                            {pageStream.map((p, i) => (
                                <div key={i} style={{ 
                                    minWidth: '32px', height: '32px', borderRadius: '4px', background: i === currentIndex ? '#10b981' : (i < currentIndex ? 'rgba(255,255,255,0.05)' : '#1e293b'),
                                    color: i === currentIndex ? '#000' : (i < currentIndex ? '#475569' : '#fff'),
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem',
                                    transition: 'all 0.3s', border: i === currentIndex ? '2px solid #fff' : '1px solid rgba(255,255,255,0.1)'
                                }}>
                                    {p}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '30px' }}>
                        {/* Memory Frames Visualization */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="glass-card" style={{ padding: '30px', position: 'relative' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '25px', letterSpacing: '1px' }}>物理内存块 // PHYSICAL_MEMORY_FRAMES</h4>
                                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '180px' }}>
                                    {frames.map((f, i) => (
                                        <div key={i} style={{ position: 'relative', textAlign: 'center' }}>
                                            {/* Clock Pointer */}
                                            {algo === 'CLOCK' && clockPointer === i && (
                                                <div style={{ position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', color: '#f59e0b', fontSize: '1.5rem', animation: 'bounce 1s infinite' }}>👇</div>
                                            )}
                                            
                                            <div style={{ 
                                                width: '80px', height: '100px', background: f !== null ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.02)',
                                                border: f !== null ? '2px solid #10b981' : '2px dashed #334155',
                                                borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '2rem', fontWeight: 'bold', color: '#10b981', position: 'relative',
                                                boxShadow: f !== null ? '0 0 20px rgba(16, 185, 129, 0.1)' : 'none',
                                                transition: 'all 0.4s'
                                            }}>
                                                {f !== null ? f : '-'}
                                                
                                                {/* Use Bit for Clock */}
                                                {algo === 'CLOCK' && f !== null && (
                                                    <div style={{ position: 'absolute', bottom: '5px', right: '5px', fontSize: '0.6rem', color: useBits[i] ? '#10b981' : '#ef4444', background: 'rgba(0,0,0,0.5)', padding: '2px 4px', borderRadius: '2px' }}>
                                                        U:{useBits[i]}
                                                    </div>
                                                )}
                                            </div>
                                            <div style={{ marginTop: '10px', color: '#475569', fontSize: '0.7rem', fontWeight: 'bold' }}>FRAME_{i}</div>
                                        </div>
                                    ))}
                                </div>
                                
                                {/* Flash Effect for Fault */}
                                {lastAction?.type === 'FAULT' && (
                                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', border: '2px solid #ef4444', animation: 'pulseRed 0.5s', pointerEvents: 'none' }}></div>
                                )}
                            </div>

                            <div className="glass-card" style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '5px' }}>系统状态 // SYSTEM_LOG</h4>
                                        <div style={{ color: '#10b981', fontFamily: 'monospace', fontSize: '0.8rem' }}>{status}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ef4444' }}>{faults}</div>
                                        <div style={{ fontSize: '0.6rem', color: '#475569', letterSpacing: '1px' }}>PAGE_FAULTS</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Controls & Metrics */}
                        <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <button className="btn-glow" onClick={runSimulation} disabled={running} style={{ width: '100%', margin: 0 }}>
                                    {running ? '模拟运行中...' : '启动模拟'}
                                </button>
                                <button className="btn-outline" onClick={reset} disabled={running} style={{ width: '100%', marginTop: '10px' }}>重置</button>
                                
                                <div style={{ marginTop: '20px' }}>
                                    <label style={{ color: '#475569', fontSize: '0.7rem', display: 'block', marginBottom: '8px' }}>置换算法 // ALGO_SELECT</label>
                                    <select value={algo} onChange={e => setAlgo(e.target.value)} disabled={running} style={{ width: '100%', background: '#0f172a', color: '#fff', border: '1px solid #334155', padding: '10px', borderRadius: '6px' }}>
                                        <option value="FIFO">先进先出 (FIFO)</option>
                                        <option value="LRU">最近最久未使用 (LRU)</option>
                                        <option value="CLOCK">时钟算法 (CLOCK)</option>
                                    </select>
                                </div>
                            </div>

                            {/* LRU Stack Visualizer */}
                            {algo === 'LRU' && (
                                <div className="glass-card" style={{ padding: '20px', flex: 1 }}>
                                    <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>LRU 访问栈 // RECENT_ACCESS_STACK</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '5px' }}>
                                        {lruStack.map((p, i) => (
                                            <div key={i} style={{ padding: '8px', background: i === 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.1)', border: i === 0 ? '1px solid #ef4444' : '1px solid #10b981', borderRadius: '4px', textAlign: 'center', fontSize: '0.8rem', color: i === 0 ? '#ef4444' : '#10b981' }}>
                                                PAGE {p} {i === 0 ? '(Victim)' : ''}
                                            </div>
                                        ))}
                                        {lruStack.length === 0 && <span style={{ color: '#1e293b', fontSize: '0.8rem' }}>EMPTY</span>}
                                    </div>
                                </div>
                            )}
                            
                            {/* Algorithm Explainer */}
                            <div className="glass-card" style={{ padding: '20px', fontSize: '0.75rem', color: '#94a3b8', lineHeight: '1.5' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '10px' }}>核心原理</h4>
                                {algo === 'LRU' ? '记录页面最后一次被访问的时间，淘汰最久未访问的页面。' : 
                                 algo === 'FIFO' ? '淘汰最早进入内存的页面，不考虑访问频率。' : 
                                 '类似于 LRU，但通过引用位 (U) 给予页面第二次机会，减少搜索开销。'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes pulseRed {
                    0% { opacity: 0; }
                    50% { opacity: 1; }
                    100% { opacity: 0; }
                }
                @keyframes bounce {
                    0%, 100% { transform: translate(-50%, 0); }
                    50% { transform: translate(-50%, -10px); }
                }
            `}} />
        </div>
    );
};

export default MemoryManagementLab;
