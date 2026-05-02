import React, { useState } from 'react';

const TCPHandshakeLab = () => {
    const [step, setStep] = useState(0);
    const [packets, setPackets] = useState([]);
    const [running, setRunning] = useState(false);
    const [status, setStatus] = useState('CLOSED');

    const steps = [
        { label: 'SYN', desc: 'Client sends SYN (seq=x)', from: 'Client', to: 'Server', color: '#8b5cf6', state: 'SYN_SENT' },
        { label: 'SYN-ACK', desc: 'Server responds with SYN (seq=y), ACK (ack=x+1)', from: 'Server', to: 'Client', color: '#10b981', state: 'SYN_RCVD' },
        { label: 'ACK', desc: 'Client sends ACK (ack=y+1)', from: 'Client', to: 'Server', color: '#3b82f6', state: 'ESTABLISHED' }
    ];

    const nextStep = () => {
        if (step >= steps.length) return;
        
        const current = steps[step];
        setPackets(prev => [...prev, { ...current, id: Date.now() }]);
        setStatus(current.state);
        setStep(step + 1);
    };

    const reset = () => {
        setStep(0);
        setPackets([]);
        setStatus('CLOSED');
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#8b5cf6', borderRadius: '50%', boxShadow: '0 0 10px #8b5cf6' }}></div>
                        <h3>TCP 三次握手实验室 (TCP-Handshake)</h3>
                    </div>
                    <div className="badge">TRANSPORT // RELIABLE_COMM</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '40px' }}>
                    
                    {/* Visualizer Area */}
                    <div style={{ flex: 1, height: '500px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', position: 'relative', display: 'flex', padding: '40px' }}>
                        
                        {/* Client Node */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '12px', background: '#1e293b', border: '2px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', boxShadow: '0 0 20px rgba(59,130,246,0.2)' }}>💻</div>
                            <div style={{ marginTop: '10px', color: '#3b82f6', fontWeight: 'bold' }}>CLIENT (Active)</div>
                            <div style={{ flex: 1, width: '2px', background: 'rgba(255,255,255,0.1)', margin: '20px 0' }}></div>
                        </div>

                        {/* Network / Packet Area */}
                        <div style={{ flex: 2, position: 'relative' }}>
                            {packets.map((pkt, i) => (
                                <div key={pkt.id} style={{ 
                                    position: 'absolute', left: pkt.from === 'Client' ? '0' : '100%', 
                                    top: `${(i + 1) * 100}px`, width: '100px', padding: '8px', borderRadius: '6px',
                                    background: pkt.color, color: '#000', fontWeight: 'bold', textAlign: 'center', fontSize: '0.8rem',
                                    transform: 'translateX(-50%)', animation: pkt.from === 'Client' ? 'moveRight 1s forwards' : 'moveLeft 1s forwards',
                                    boxShadow: `0 0 15px ${pkt.color}88`
                                }}>
                                    {pkt.label}
                                </div>
                            ))}
                        </div>

                        {/* Server Node */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '12px', background: '#1e293b', border: '2px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', boxShadow: '0 0 20px rgba(16,185,129,0.2)' }}>🖥️</div>
                            <div style={{ marginTop: '10px', color: '#10b981', fontWeight: 'bold' }}>SERVER (Listen)</div>
                            <div style={{ flex: 1, width: '2px', background: 'rgba(255,255,255,0.1)', margin: '20px 0' }}></div>
                        </div>

                        {/* Status Overlay */}
                        <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(15, 23, 42, 0.9)', padding: '8px 20px', borderRadius: '20px', border: '1px solid rgba(139, 92, 246, 0.3)', color: '#8b5cf6', fontWeight: 'bold', fontSize: '0.9rem' }}>
                            STATE: {status}
                        </div>
                    </div>

                    {/* Controls */}
                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <button className="btn-glow" onClick={nextStep} disabled={step >= steps.length} style={{ width: '100%', background: '#8b5cf6', color: '#fff' }}>
                                {step === 0 ? '发起连接 (SYN)' : (step < steps.length ? '执行下一步' : '连接已建立')}
                            </button>
                            <button className="btn-outline" onClick={reset} style={{ width: '100%', marginTop: '10px' }}>重置状态</button>
                        </div>

                        <div className="glass-card" style={{ padding: '25px', flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>步骤解析 // STEP_DETAIL</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {steps.map((s, i) => (
                                    <div key={i} style={{ 
                                        padding: '12px', borderRadius: '8px', background: step > i ? s.color + '22' : 'transparent',
                                        border: step > i ? `1px solid ${s.color}` : '1px solid #1e293b', opacity: step > i ? 1 : 0.4,
                                        transition: 'all 0.3s'
                                    }}>
                                        <div style={{ color: s.color, fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '4px' }}>{s.label}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{s.desc}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes moveRight {
                    from { left: 0%; }
                    to { left: 100%; }
                }
                @keyframes moveLeft {
                    from { left: 100%; }
                    to { left: 0%; }
                }
            `}} />
        </div>
    );
};

export default TCPHandshakeLab;
