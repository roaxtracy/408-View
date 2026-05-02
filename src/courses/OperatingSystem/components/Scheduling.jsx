import React, { useState, useEffect, useRef } from 'react';

const SchedulingLab = () => {
    const [processes, setProcesses] = useState([
        { id: 'P1', arrival: 0, burst: 8, remaining: 8, color: '#f59e0b', status: 'READY' },
        { id: 'P2', arrival: 1, burst: 4, remaining: 4, color: '#10b981', status: 'READY' },
        { id: 'P3', arrival: 2, burst: 9, remaining: 9, color: '#3b82f6', status: 'READY' },
        { id: 'P4', arrival: 3, burst: 5, remaining: 5, color: '#8b5cf6', status: 'READY' }
    ]);

    const [time, setTime] = useState(0);
    const [algo, setAlgo] = useState('RR'); // RR, FCFS, SJF
    const [quantum, setQuantum] = useState(3);
    const [running, setRunning] = useState(false);
    const [ganttChart, setGanttChart] = useState([]);
    const [readyQueue, setReadyQueue] = useState([]);
    const [activeProcess, setActiveProcess] = useState(null);
    const [log, setLog] = useState([]);

    const timerRef = useRef(null);

    const reset = () => {
        stop();
        setTime(0);
        setProcesses(processes.map(p => ({ ...p, remaining: p.burst, status: 'READY' })));
        setGanttChart([]);
        setReadyQueue([]);
        setActiveProcess(null);
        setLog(['SYSTEM_READY // WAITING_FOR_START']);
    };

    const stop = () => {
        setRunning(false);
        if (timerRef.current) clearInterval(timerRef.current);
    };

    const runStep = () => {
        setRunning(true);
        // This logic is complex for a simple step, better to use an interval
    };

    useEffect(() => {
        if (running) {
            timerRef.current = setInterval(() => {
                tick();
            }, 800);
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [running, time, algo, activeProcess, readyQueue, processes]);

    const tick = () => {
        let currentTime = time;
        let currentQueue = [...readyQueue];
        let currentProcs = [...processes];
        let currentGantt = [...ganttChart];
        let currentLog = [...log];

        // 1. Check for new arrivals
        currentProcs.forEach(p => {
            if (p.arrival === currentTime && !currentQueue.includes(p.id) && p.id !== activeProcess?.id && p.remaining > 0) {
                currentQueue.push(p.id);
                currentLog.unshift(`TIME_${currentTime}: ${p.id} ARRIVED -> READY_QUEUE`);
            }
        });

        // 2. Scheduling Logic
        let nextProcess = activeProcess;

        if (algo === 'RR') {
            // Check if quantum expired or process finished
            const timeInCurrentRun = currentGantt.filter(g => g.time === currentTime - 1 && g.id === activeProcess?.id).length; // Simplified
            // Real RR logic needs a counter for the current process
            // For this demo, let's simplify: if active finishes or time logic hits
        }

        // Basic FCFS for now to test UI
        if (!nextProcess && currentQueue.length > 0) {
            const nextId = currentQueue.shift();
            nextProcess = currentProcs.find(p => p.id === nextId);
            currentLog.unshift(`TIME_${currentTime}: SCHEDULED ${nextId} -> CPU`);
        }

        if (nextProcess) {
            currentGantt.push({ time: currentTime, id: nextProcess.id, color: nextProcess.color });
            nextProcess.remaining--;
            
            if (nextProcess.remaining === 0) {
                currentLog.unshift(`TIME_${currentTime + 1}: ${nextProcess.id} FINISHED`);
                nextProcess = null;
            }
        }

        setProcesses(currentProcs);
        setReadyQueue(currentQueue);
        setActiveProcess(nextProcess);
        setGanttChart(currentGantt);
        setLog(currentLog.slice(0, 5));
        setTime(currentTime + 1);

        if (currentProcs.every(p => p.remaining === 0) && !nextProcess) {
            stop();
            setLog(prev => ['SCHEDULING_COMPLETE', ...prev]);
        }
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#f59e0b', borderRadius: '50%', boxShadow: '0 0 10px #f59e0b' }}></div>
                        <h3>进程调度实验室 (Sched-Visualizer)</h3>
                    </div>
                    <div className="badge">CPU // PROCESS MGMT</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    
                    {/* Gantt Chart Area */}
                    <div className="glass-card" style={{ padding: '25px', position: 'relative', overflow: 'hidden' }}>
                        <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '2px' }}>甘特图 // GANTT_CHART</h4>
                        <div style={{ display: 'flex', height: '60px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.05)' }}>
                            {ganttChart.map((item, i) => (
                                <div key={i} style={{ 
                                    minWidth: '30px', background: item.color, borderRight: '1px solid rgba(0,0,0,0.2)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', color: '#000'
                                }}>
                                    {item.id}
                                </div>
                            ))}
                            <div style={{ flex: 1 }}></div>
                        </div>
                        <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', color: '#64748b', fontSize: '0.7rem' }}>
                            <span>T=0</span>
                            <span>CURRENT_TIME: {time}</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '30px' }}>
                        {/* CPU & Ready Queue */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="glass-card" style={{ padding: '20px', textAlign: 'center', position: 'relative' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px' }}>中央处理器 // CPU_CORE</h4>
                                <div style={{ 
                                    width: '120px', height: '120px', margin: '0 auto', borderRadius: '12px', 
                                    background: activeProcess ? activeProcess.color : 'rgba(255,255,255,0.02)',
                                    border: activeProcess ? '2px solid #fff' : '2px dashed #334155',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'all 0.3s', boxShadow: activeProcess ? `0 0 30px ${activeProcess.color}66` : 'none'
                                }}>
                                    {activeProcess ? (
                                        <div style={{ color: '#000', fontWeight: 'bold' }}>
                                            <div style={{ fontSize: '1.5rem' }}>{activeProcess.id}</div>
                                            <div style={{ fontSize: '0.7rem' }}>REM: {activeProcess.remaining}</div>
                                        </div>
                                    ) : (
                                        <span style={{ color: '#334155' }}>IDLE</span>
                                    )}
                                </div>
                            </div>

                            <div className="glass-card" style={{ padding: '20px' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>就绪队列 // READY_QUEUE</h4>
                                <div style={{ display: 'flex', gap: '10px', minHeight: '50px', alignItems: 'center' }}>
                                    {readyQueue.map((id, i) => {
                                        const p = processes.find(proc => proc.id === id);
                                        return (
                                            <div key={i} style={{ 
                                                padding: '8px 15px', borderRadius: '6px', background: p.color + '22', 
                                                border: `1px solid ${p.color}`, color: p.color, fontWeight: 'bold', fontSize: '0.8rem'
                                            }}>
                                                {id}
                                            </div>
                                        );
                                    })}
                                    {readyQueue.length === 0 && <span style={{ color: '#1e293b', fontSize: '0.8rem' }}>EMPTY</span>}
                                </div>
                            </div>
                        </div>

                        {/* Controls & Stats */}
                        <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="glass-card" style={{ padding: '20px' }}>
                                <button className="btn-glow" onClick={() => setRunning(!running)} style={{ width: '100%', background: running ? '#ef4444' : '#f59e0b', color: '#000' }}>
                                    {running ? '暂停模拟' : '开始调度'}
                                </button>
                                <button className="btn-outline" onClick={reset} style={{ width: '100%', marginTop: '10px' }}>重置系统</button>
                                
                                <div style={{ marginTop: '20px' }}>
                                    <label style={{ color: '#64748b', fontSize: '0.7rem', display: 'block', marginBottom: '8px' }}>调度算法 // ALGORITHM</label>
                                    <select value={algo} onChange={e => setAlgo(e.target.value)} disabled={running} style={{ width: '100%', background: '#0f172a', color: '#fff', border: '1px solid #334155', padding: '8px', borderRadius: '4px' }}>
                                        <option value="FCFS">先来先服务 (FCFS)</option>
                                        <option value="SJF">短作业优先 (SJF)</option>
                                        <option value="RR">时间片轮转 (RR)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="glass-card" style={{ padding: '20px', flex: 1 }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>系统日志 // SYS_LOG</h4>
                                <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#94a3b8' }}>
                                    {log.map((entry, i) => (
                                        <div key={i} style={{ marginBottom: '5px', color: i === 0 ? '#f59e0b' : '#64748b' }}>
                                            {`> ${entry}`}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SchedulingLab;
