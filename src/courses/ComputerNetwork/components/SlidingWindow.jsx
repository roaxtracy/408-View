import React, { useState, useEffect, useRef } from 'react';

const SlidingWindowLab = () => {
    const [windowSize, setWindowSize] = useState(4);
    const [algo, setAlgo] = useState('GBN'); // GBN, SR
    const [senderBase, setSenderBase] = useState(0);
    const [nextSeqNum, setNextSeqNum] = useState(0);
    const [packets, setPackets] = useState([]); // { seq, status: 'SENT' | 'ACKED' | 'LOST', x, y }
    const [acks, setAcks] = useState([]);
    const [running, setRunning] = useState(false);
    const [timer, setTimer] = useState(0);
    const [log, setLog] = useState(['READY_FOR_TRANSMISSION']);

    const totalPackets = 12;
    const intervalRef = useRef(null);

    const reset = () => {
        setSenderBase(0);
        setNextSeqNum(0);
        setPackets([]);
        setAcks([]);
        setRunning(false);
        setTimer(0);
        setLog(['SYSTEM_RESET']);
    };

    const sendPacket = () => {
        if (nextSeqNum < senderBase + windowSize && nextSeqNum < totalPackets) {
            const newPacket = { 
                seq: nextSeqNum, 
                status: 'SENT', 
                progress: 0, 
                id: Date.now() 
            };
            setPackets(prev => [...prev, newPacket]);
            setLog(prev => [`SENT: PACKET_${nextSeqNum}`, ...prev]);
            setNextSeqNum(prev => prev + 1);
        }
    };

    useEffect(() => {
        if (running) {
            intervalRef.current = setInterval(() => {
                updateSimulation();
            }, 100);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [running, packets, acks, senderBase, nextSeqNum]);

    const updateSimulation = () => {
        // Update Packet Progress
        setPackets(prev => {
            const next = prev.map(p => {
                if (p.status === 'SENT') {
                    const newProgress = p.progress + 2;
                    if (newProgress >= 100) {
                        // Packet arrived at receiver
                        handleArrival(p.seq);
                        return { ...p, status: 'ARRIVED', progress: 100 };
                    }
                    return { ...p, progress: newProgress };
                }
                return p;
            }).filter(p => p.progress < 100 || p.status === 'ARRIVED'); // Keep briefly
            return next;
        });

        // Update ACK Progress
        setAcks(prev => {
            return prev.map(a => {
                const newProgress = a.progress + 2;
                if (newProgress >= 100) {
                    handleAck(a.seq);
                    return { ...a, status: 'DELIVERED', progress: 100 };
                }
                return { ...a, progress: newProgress };
            }).filter(a => a.progress < 100);
        });
    };

    const handleArrival = (seq) => {
        // Simple GBN/SR logic for ACKs
        // In this simplified lab, we just send ACK back immediately
        setAcks(prev => [...prev, { seq, progress: 0, id: Date.now() }]);
        setLog(prev => [`RECEIVED: PACKET_${seq} -> SENDING_ACK`, ...prev]);
    };

    const handleAck = (seq) => {
        if (algo === 'GBN') {
            if (seq >= senderBase) {
                setSenderBase(seq + 1);
                setLog(prev => [`CUMULATIVE_ACK: ${seq} -> SLIDING_WINDOW_TO_${seq + 1}`, ...prev]);
            }
        } else {
            // SR logic would be more complex, marking specific seq as acked
            if (seq === senderBase) {
                setSenderBase(prev => prev + 1);
            }
        }
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px #10b981' }}></div>
                        <h3>滑动窗口协议实验室 (Window-Sim)</h3>
                    </div>
                    <div className="badge">DATA_LINK // FLOW_CONTROL</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    
                    {/* Visual Transmission Area */}
                    <div className="glass-card" style={{ height: '300px', position: 'relative', overflow: 'hidden', padding: '40px' }}>
                        
                        {/* Sender Side */}
                        <div style={{ position: 'absolute', left: '40px', top: '50%', transform: 'translateY(-50%)', textAlign: 'center' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: '#1e293b', border: '2px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📤</div>
                            <div style={{ marginTop: '10px', fontSize: '0.7rem', color: '#3b82f6', fontWeight: 'bold' }}>SENDER</div>
                        </div>

                        {/* Receiver Side */}
                        <div style={{ position: 'absolute', right: '40px', top: '50%', transform: 'translateY(-50%)', textAlign: 'center' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: '#1e293b', border: '2px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📥</div>
                            <div style={{ marginTop: '10px', fontSize: '0.7rem', color: '#10b981', fontWeight: 'bold' }}>RECEIVER</div>
                        </div>

                        {/* Wire & Packets */}
                        <div style={{ position: 'absolute', left: '100px', right: '100px', top: '45%', height: '2px', background: 'rgba(255,255,255,0.05)' }}></div>
                        <div style={{ position: 'absolute', left: '100px', right: '100px', top: '55%', height: '2px', background: 'rgba(255,255,255,0.05)' }}></div>

                        {packets.map(p => (
                            <div key={p.id} style={{ 
                                position: 'absolute', left: `calc(100px + ${p.progress}% * (100% - 200px) / 100)`, 
                                top: '40%', width: '30px', height: '20px', background: '#3b82f6', borderRadius: '4px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold', color: '#fff',
                                boxShadow: '0 0 10px rgba(59,130,246,0.5)'
                            }}>
                                {p.seq}
                            </div>
                        ))}

                        {acks.map(a => (
                            <div key={a.id} style={{ 
                                position: 'absolute', right: `calc(100px + ${a.progress}% * (100% - 200px) / 100)`, 
                                top: '55%', width: '30px', height: '20px', background: '#10b981', borderRadius: '4px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 'bold', color: '#000',
                                boxShadow: '0 0 10px rgba(16,185,129,0.5)'
                            }}>
                                ACK{a.seq}
                            </div>
                        ))}
                    </div>

                    {/* Window Status Bar */}
                    <div className="glass-card" style={{ padding: '20px' }}>
                        <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>发送窗口状态 // SENDER_WINDOW (BASE={senderBase}, SIZE={windowSize})</h4>
                        <div style={{ display: 'flex', gap: '5px' }}>
                            {Array.from({ length: totalPackets }).map((_, i) => {
                                const isInWindow = i >= senderBase && i < senderBase + windowSize;
                                const isSent = i < nextSeqNum;
                                const isAcked = i < senderBase;
                                
                                return (
                                    <div key={i} style={{ 
                                        flex: 1, height: '40px', borderRadius: '4px',
                                        background: isAcked ? '#10b981' : (isSent ? '#3b82f6' : 'rgba(255,255,255,0.02)'),
                                        border: isInWindow ? '2px solid #fff' : '1px solid rgba(255,255,255,0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold',
                                        color: isAcked || isSent ? '#fff' : '#475569', transition: 'all 0.3s'
                                    }}>
                                        {i}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Controls & Logs */}
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <div className="glass-card" style={{ width: '300px', padding: '25px' }}>
                            <button className="btn-glow" onClick={() => setRunning(!running)} style={{ width: '100%', background: running ? '#ef4444' : '#10b981', color: '#000', margin: 0 }}>
                                {running ? '暂停模拟' : '自动模拟运行'}
                            </button>
                            <button className="btn-outline" onClick={sendPacket} disabled={nextSeqNum >= senderBase + windowSize} style={{ width: '100%', marginTop: '10px' }}>
                                发送单帧 (Send Frame)
                            </button>
                            <button className="btn-outline" onClick={reset} style={{ width: '100%', marginTop: '10px', borderColor: '#475569', color: '#475569' }}>重置系统</button>
                            
                            <div style={{ marginTop: '20px' }}>
                                <label style={{ color: '#64748b', fontSize: '0.7rem', display: 'block', marginBottom: '8px' }}>协议类型 // PROTOCOL</label>
                                <select value={algo} onChange={e => setAlgo(e.target.value)} style={{ width: '100%', background: '#0f172a', color: '#fff', border: '1px solid #334155', padding: '10px', borderRadius: '6px' }}>
                                    <option value="GBN">回退N帧 (GBN)</option>
                                    <option value="SR">选择重传 (SR)</option>
                                </select>
                            </div>
                        </div>

                        <div className="glass-card" style={{ flex: 1, padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>实时通信日志 // COMM_LOG</h4>
                            <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#94a3b8', height: '120px', overflowY: 'auto' }}>
                                {log.map((entry, i) => (
                                    <div key={i} style={{ marginBottom: '5px', color: i === 0 ? '#10b981' : '#64748b' }}>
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

export default SlidingWindowLab;
