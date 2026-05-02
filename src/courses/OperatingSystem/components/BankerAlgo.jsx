import React, { useState } from 'react';

const BankerAlgoLab = () => {
    const [available, setAvailable] = useState([3, 3, 2]);
    const [processes, setProcesses] = useState([
        { id: 'P0', allocation: [0, 1, 0], max: [7, 5, 3], need: [7, 4, 3], finished: false },
        { id: 'P1', allocation: [2, 0, 0], max: [3, 2, 2], need: [1, 2, 2], finished: false },
        { id: 'P2', allocation: [3, 0, 2], max: [9, 0, 2], need: [6, 0, 0], finished: false },
        { id: 'P3', allocation: [2, 1, 1], max: [2, 2, 2], need: [0, 1, 1], finished: false },
        { id: 'P4', allocation: [0, 0, 2], max: [4, 3, 3], need: [4, 3, 1], finished: false }
    ]);

    const [running, setRunning] = useState(false);
    const [work, setWork] = useState([...available]);
    const [safeSequence, setSafeSequence] = useState([]);
    const [log, setLog] = useState([]);
    const [activeProcIdx, setActiveProcIdx] = useState(-1);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const checkSafety = async () => {
        setRunning(true);
        setSafeSequence([]);
        setLog(['STARTING_SAFETY_ALGORITHM...']);
        
        let currentWork = [...available];
        setWork(currentWork);
        
        let currentProcs = processes.map(p => ({ ...p, finished: false }));
        setProcesses(currentProcs);
        
        let sequence = [];
        let count = 0;

        while (count < processes.length) {
            let found = false;
            for (let i = 0; i < currentProcs.length; i++) {
                if (!currentProcs[i].finished) {
                    setActiveProcIdx(i);
                    setLog(prev => [`CHECKING_${currentProcs[i].id}: NEED[${currentProcs[i].need}] <= WORK[${currentWork}]?`, ...prev]);
                    await sleep(1000);

                    const canAlloc = currentProcs[i].need.every((val, idx) => val <= currentWork[idx]);
                    
                    if (canAlloc) {
                        setLog(prev => [`SUCCESS: ${currentProcs[i].id} CAN_FINISH. ADDING_ALLOCATION_TO_WORK.`, ...prev]);
                        currentWork = currentWork.map((val, idx) => val + currentProcs[i].allocation[idx]);
                        setWork([...currentWork]);
                        currentProcs[i].finished = true;
                        setProcesses([...currentProcs]);
                        sequence.push(currentProcs[i].id);
                        setSafeSequence([...sequence]);
                        count++;
                        found = true;
                        await sleep(800);
                        break;
                    } else {
                        setLog(prev => [`FAILED: ${currentProcs[i].id} MUST_WAIT.`, ...prev]);
                        await sleep(600);
                    }
                }
            }
            if (!found) {
                setLog(prev => ['SYSTEM_IS_IN_UNSAFE_STATE!', ...prev]);
                break;
            }
        }

        if (count === processes.length) {
            setLog(prev => ['SYSTEM_IS_SAFE // SEQUENCE_FOUND', ...prev]);
        }
        setActiveProcIdx(-1);
        setRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#ef4444', borderRadius: '50%', boxShadow: '0 0 10px #ef4444' }}></div>
                        <h3>银行家算法实验室 (Banker-Safe)</h3>
                    </div>
                    <div className="badge">CONCURRENCY // DEADLOCK_AVOIDANCE</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    
                    {/* Main Matrix Panel */}
                    <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>资源矩阵 // RESOURCE_MATRICES</h4>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.8rem', textAlign: 'center' }}>
                                <thead>
                                    <tr style={{ color: '#64748b', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <th style={{ padding: '10px' }}>PROC</th>
                                        <th style={{ padding: '10px' }}>MAX (A B C)</th>
                                        <th style={{ padding: '10px' }}>ALLOC (A B C)</th>
                                        <th style={{ padding: '10px' }}>NEED (A B C)</th>
                                        <th style={{ padding: '10px' }}>STATUS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {processes.map((p, i) => (
                                        <tr key={i} style={{ 
                                            background: activeProcIdx === i ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                                            borderBottom: '1px solid rgba(255,255,255,0.02)',
                                            transition: 'all 0.3s'
                                        }}>
                                            <td style={{ padding: '12px', fontWeight: 'bold' }}>{p.id}</td>
                                            <td style={{ padding: '12px' }}>{p.max.join(' ')}</td>
                                            <td style={{ padding: '12px', color: '#10b981' }}>{p.allocation.join(' ')}</td>
                                            <td style={{ padding: '12px', color: '#ef4444' }}>{p.need.join(' ')}</td>
                                            <td style={{ padding: '12px' }}>
                                                {p.finished ? <span style={{ color: '#10b981' }}>DONE</span> : <span style={{ color: '#475569' }}>WAIT</span>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Work Vector Visualizer */}
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <div className="glass-card" style={{ flex: 1, padding: '20px', textAlign: 'center' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.6rem', marginBottom: '10px' }}>WORK (AVAILABLE)</h4>
                                <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#f59e0b', letterSpacing: '8px' }}>
                                    {work.join(' ')}
                                </div>
                            </div>
                            <div className="glass-card" style={{ flex: 2, padding: '20px' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.6rem', marginBottom: '10px' }}>SAFE_SEQUENCE</h4>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', height: '40px' }}>
                                    {safeSequence.map((id, i) => (
                                        <React.Fragment key={i}>
                                            <div style={{ padding: '5px 12px', background: '#10b981', color: '#000', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.8rem' }}>{id}</div>
                                            {i < safeSequence.length - 1 && <span style={{ color: '#475569' }}>→</span>}
                                        </React.Fragment>
                                    ))}
                                    {safeSequence.length === 0 && <span style={{ color: '#1e293b' }}>CALCULATING...</span>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls & Log */}
                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <button className="btn-glow" onClick={checkSafety} disabled={running} style={{ width: '100%', background: '#ef4444', color: '#fff', margin: 0 }}>
                                验证安全性 (Check Safety)
                            </button>
                            <button className="btn-outline" onClick={() => {
                                setAvailable([3, 3, 2]);
                                setProcesses(processes.map(p => ({ ...p, finished: false })));
                                setWork([3, 3, 2]);
                                setSafeSequence([]);
                                setLog([]);
                            }} disabled={running} style={{ width: '100%', marginTop: '10px' }}>重置矩阵</button>
                        </div>

                        <div className="glass-card" style={{ padding: '25px', flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>演练日志 // ALGO_TRACE</h4>
                            <div style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: '#94a3b8' }}>
                                {log.map((entry, i) => (
                                    <div key={i} style={{ marginBottom: '8px', color: i === 0 ? '#ef4444' : '#64748b' }}>
                                        {`> ${entry}`}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BankerAlgoLab;
