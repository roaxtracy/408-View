import React, { useState, useRef } from 'react';

const DiskSchedulingLab = () => {
    const [requests, setRequests] = useState([98, 183, 37, 122, 14, 124, 65, 67]);
    const [headStart, setHeadStart] = useState(53);
    const [algo, setAlgo] = useState('SSTF'); // FCFS, SSTF, SCAN, CSCAN
    const [scanDir, setScanDir] = useState('right'); // For SCAN/C-SCAN
    const [result, setResult] = useState(null);
    const [running, setRunning] = useState(false);
    const [currentStep, setCurrentStep] = useState(-1);

    const DISK_SIZE = 200;
    const TRACK_WIDTH = 600;

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const calcFCFS = (reqs, head) => {
        const seq = [head, ...reqs];
        let totalMoves = 0;
        for (let i = 1; i < seq.length; i++) totalMoves += Math.abs(seq[i] - seq[i - 1]);
        return { sequence: seq, totalMoves };
    };

    const calcSSTF = (reqs, head) => {
        let remaining = [...reqs];
        let current = head;
        const sequence = [head];
        let totalMoves = 0;
        while (remaining.length > 0) {
            let minDist = Infinity, minIdx = -1;
            remaining.forEach((r, i) => {
                const d = Math.abs(r - current);
                if (d < minDist) { minDist = d; minIdx = i; }
            });
            totalMoves += minDist;
            current = remaining[minIdx];
            sequence.push(current);
            remaining.splice(minIdx, 1);
        }
        return { sequence, totalMoves };
    };

    const calcSCAN = (reqs, head, dir, circular = false) => {
        const sorted = [...reqs].sort((a, b) => a - b);
        const sequence = [head];
        let totalMoves = 0;
        let current = head;

        let right = sorted.filter(r => r >= head);
        let left = sorted.filter(r => r < head).reverse();

        if (dir === 'right') {
            if (!circular) right.push(DISK_SIZE - 1);
            [...right, ...left].forEach(r => {
                totalMoves += Math.abs(r - current);
                current = r;
                if (reqs.includes(r)) sequence.push(r);
            });
        } else {
            if (!circular) left.push(0);
            [...left, ...right].forEach(r => {
                totalMoves += Math.abs(r - current);
                current = r;
                if (reqs.includes(r)) sequence.push(r);
            });
        }
        return { sequence, totalMoves };
    };

    const runSimulation = async () => {
        setRunning(true);
        setResult(null);
        setCurrentStep(0);

        await sleep(300);

        let res;
        switch (algo) {
            case 'FCFS': res = calcFCFS(requests, headStart); break;
            case 'SSTF': res = calcSSTF(requests, headStart); break;
            case 'SCAN': res = calcSCAN(requests, headStart, scanDir, false); break;
            case 'CSCAN': res = calcSCAN(requests, headStart, 'right', true); break;
            default: res = calcFCFS(requests, headStart);
        }

        for (let i = 0; i <= res.sequence.length; i++) {
            setCurrentStep(i);
            await sleep(600);
        }

        setResult(res);
        setRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#00e5ff', borderRadius: '50%', boxShadow: '0 0 10px #00e5ff' }}></div>
                        <h3>磁盘调度实验室 (Disk-Sched)</h3>
                    </div>
                    <div className="badge">STORAGE // DISK_IO_SCHEDULING</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                    
                    {/* Disk Track Visualizer */}
                    <div className="glass-card" style={{ padding: '30px', position: 'relative' }}>
                        <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '25px', letterSpacing: '1px' }}>磁盘磁道 // DISK_TRACK (0 ~ {DISK_SIZE - 1})</h4>
                        
                        {/* Track */}
                        <div style={{ position: 'relative', height: '80px' }}>
                            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}></div>
                            
                            {/* Tick marks */}
                            {[0, 50, 100, 150, 199].map(tick => (
                                <div key={tick} style={{ position: 'absolute', left: `${(tick / (DISK_SIZE - 1)) * 100}%`, top: '50%', transform: 'translate(-50%, -50%)' }}>
                                    <div style={{ width: '2px', height: '16px', background: '#1e293b', margin: '0 auto' }}></div>
                                    <div style={{ fontSize: '0.6rem', color: '#475569', textAlign: 'center', marginTop: '5px' }}>{tick}</div>
                                </div>
                            ))}

                            {/* Request markers */}
                            {requests.map((r, i) => (
                                <div key={i} style={{ 
                                    position: 'absolute', left: `${(r / (DISK_SIZE - 1)) * 100}%`, top: '50%', 
                                    transform: 'translate(-50%, -100%)',
                                    width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b',
                                    boxShadow: '0 0 6px #f59e0b', cursor: 'default'
                                }} title={`Request: ${r}`} />
                            ))}
                            
                            {/* Head position indicator */}
                            <div style={{ 
                                position: 'absolute', left: `${(headStart / (DISK_SIZE - 1)) * 100}%`, top: '10%',
                                transform: 'translateX(-50%)',
                                transition: 'left 0.6s ease',
                                display: 'flex', flexDirection: 'column', alignItems: 'center'
                            }}>
                                <div style={{ color: '#00e5ff', fontSize: '1.2rem' }}>↕</div>
                                <div style={{ width: '3px', height: '40px', background: '#00e5ff', boxShadow: '0 0 8px #00e5ff' }}></div>
                                <div style={{ fontSize: '0.6rem', color: '#00e5ff', marginTop: '4px', fontWeight: 'bold' }}>HEAD</div>
                            </div>
                        </div>

                        {/* Sequence Path Visualization (SVG) */}
                        {result && (
                            <div style={{ marginTop: '20px' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>磁头移动轨迹 // HEAD_MOVEMENT_PATH</h4>
                                <svg width="100%" height="120" style={{ display: 'block' }}>
                                    {result.sequence.slice(0, currentStep).map((pos, i) => {
                                        if (i === 0) return null;
                                        const x1 = (result.sequence[i - 1] / (DISK_SIZE - 1)) * 100;
                                        const x2 = (pos / (DISK_SIZE - 1)) * 100;
                                        const y = 20 + i * 14;
                                        return (
                                            <g key={i}>
                                                <line x1={`${x1}%`} y1={y - 14} x2={`${x2}%`} y2={y}
                                                    stroke="#00e5ff" strokeWidth="1.5" opacity="0.7" />
                                                <circle cx={`${x2}%`} cy={y} r="4" fill="#00e5ff" />
                                                <text x={`${x2}%`} y={y - 6} fill="#64748b" fontSize="10" textAnchor="middle">{pos}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '30px' }}>
                        {/* Controls */}
                        <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <div style={{ marginBottom: '15px' }}>
                                    <label style={{ color: '#64748b', fontSize: '0.7rem', display: 'block', marginBottom: '5px' }}>磁头初始位置</label>
                                    <input type="number" value={headStart} onChange={e => setHeadStart(Number(e.target.value))} min={0} max={199} disabled={running}
                                        style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px' }} />
                                </div>
                                <div style={{ marginBottom: '15px' }}>
                                    <label style={{ color: '#64748b', fontSize: '0.7rem', display: 'block', marginBottom: '5px' }}>调度算法</label>
                                    <select value={algo} onChange={e => setAlgo(e.target.value)} disabled={running}
                                        style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px' }}>
                                        <option value="FCFS">先来先服务 (FCFS)</option>
                                        <option value="SSTF">最短寻道时间优先 (SSTF)</option>
                                        <option value="SCAN">扫描 (SCAN / 电梯)</option>
                                        <option value="CSCAN">循环扫描 (C-SCAN)</option>
                                    </select>
                                </div>
                                {(algo === 'SCAN') && (
                                    <div style={{ marginBottom: '15px' }}>
                                        <label style={{ color: '#64748b', fontSize: '0.7rem', display: 'block', marginBottom: '5px' }}>初始扫描方向</label>
                                        <select value={scanDir} onChange={e => setScanDir(e.target.value)} disabled={running}
                                            style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px' }}>
                                            <option value="right">向高磁道 →</option>
                                            <option value="left">向低磁道 ←</option>
                                        </select>
                                    </div>
                                )}
                                <button className="btn-glow" onClick={runSimulation} disabled={running} style={{ width: '100%', margin: 0, background: '#00e5ff', color: '#000' }}>
                                    {running ? '调度中...' : '启动调度模拟'}
                                </button>
                                <button className="btn-outline" onClick={() => { setResult(null); setCurrentStep(-1); }} disabled={running} style={{ width: '100%', marginTop: '10px' }}>清空结果</button>
                            </div>
                        </div>

                        {/* Results */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div className="glass-card" style={{ padding: '25px' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>请求序列 // REQUEST_QUEUE</h4>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {requests.map((r, i) => (
                                        <div key={i} style={{ width: '36px', height: '36px', background: result && result.sequence.includes(r) ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.02)', border: '1px solid #334155', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>
                                            {r}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {result && (
                                <div className="glass-card" style={{ padding: '25px' }}>
                                    <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>调度结果 // RESULT_METRICS</h4>
                                    <div style={{ display: 'flex', gap: '20px' }}>
                                        <div style={{ padding: '15px', background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.2)', borderRadius: '8px', flex: 1 }}>
                                            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#00e5ff' }}>{result.totalMoves}</div>
                                            <div style={{ fontSize: '0.65rem', color: '#475569', letterSpacing: '1px' }}>总磁道移动量 (TRACKS)</div>
                                        </div>
                                        <div style={{ padding: '15px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '8px', flex: 1 }}>
                                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#10b981', lineHeight: '2' }}>
                                                {result.sequence.join(' → ')}
                                            </div>
                                            <div style={{ fontSize: '0.65rem', color: '#475569', letterSpacing: '1px' }}>服务序列 (ORDER)</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DiskSchedulingLab;
