import React, { useState, useEffect } from 'react';

const QueueLab = () => {
    const [queue, setQueue] = useState(['REQ_01', 'REQ_02', 'REQ_03']);
    const [inputValue, setInputValue] = useState('');
    const [status, setStatus] = useState('BUFFER_READY');
    const [animating, setAnimating] = useState(false);
    const [action, setAction] = useState(null); // 'enqueue', 'dequeue'

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const enqueue = async () => {
        if (!inputValue || animating) return;
        if (queue.length >= 6) {
            setStatus('WARNING: BUFFER_FULL');
            return;
        }

        setAnimating(true);
        setAction('enqueue');
        setStatus(`ENQUEUING_PACKET: ${inputValue}`);
        
        await sleep(800);
        setQueue(prev => [...prev, inputValue]);
        setInputValue('');
        setStatus(`ENQUEUE_SUCCESS: REAR_PTR_INC`);
        setAnimating(false);
        setAction(null);
    };

    const dequeue = async () => {
        if (queue.length === 0 || animating) {
            setStatus('WARNING: BUFFER_EMPTY');
            return;
        }

        setAnimating(true);
        setAction('dequeue');
        const removed = queue[0];
        setStatus(`DEQUEUING_PACKET: ${removed}`);
        
        await sleep(800);
        setQueue(prev => prev.slice(1));
        setStatus(`DEQUEUE_SUCCESS: FRONT_PTR_INC`);
        setAnimating(false);
        setAction(null);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px #10b981' }}></div>
                        <h3>队列实验室 (FIFO Pipeline)</h3>
                    </div>
                    <div className="badge">LINEAR // FIRST-IN FIRST-OUT</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px', minHeight: '500px' }}>
                    <div className="canvas-area" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px', position: 'relative', overflow: 'hidden' }}>
                        
                        {/* Background Grid */}
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05, pointerEvents: 'none', backgroundImage: 'linear-gradient(#00e5ff 1px, transparent 1px), linear-gradient(90deg, #00e5ff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                        {/* Pipeline Rail */}
                        <div style={{ 
                            display: 'flex', gap: '15px', padding: '25px', 
                            borderLeft: '4px solid rgba(16, 185, 129, 0.4)',
                            borderRight: '4px solid rgba(16, 185, 129, 0.4)',
                            background: 'rgba(0,0,0,0.3)', width: '100%', minHeight: '140px',
                            position: 'relative', borderRadius: '4px',
                            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                        }}>
                            {/* Entry/Exit Portals */}
                            <div style={{ position: 'absolute', left: '-10px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '80%', background: 'linear-gradient(to right, #10b981, transparent)', opacity: 0.3 }}></div>
                            <div style={{ position: 'absolute', right: '-10px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '80%', background: 'linear-gradient(to left, #10b981, transparent)', opacity: 0.3 }}></div>

                            {queue.map((item, i) => (
                                <div key={i} className={`queue-item ${action === 'dequeue' && i === 0 ? 'exit-anim' : ''}`} style={{ 
                                    minWidth: '90px', height: '90px', background: 'rgba(16, 185, 129, 0.1)', 
                                    border: '2px solid #10b981', color: '#fff', 
                                    fontWeight: 'bold', display: 'flex', alignItems: 'center', 
                                    justifyContent: 'center', borderRadius: '12px',
                                    fontSize: '0.9rem', textAlign: 'center',
                                    boxShadow: '0 0 15px rgba(16, 185, 129, 0.2)',
                                    transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                    position: 'relative'
                                }}>
                                    <span style={{ position: 'absolute', top: '-25px', color: '#475569', fontSize: '0.6rem', fontFamily: 'monospace' }}>ADDR_0x{i}</span>
                                    {item}
                                    
                                    {/* Pointers */}
                                    {i === 0 && (
                                        <div style={{ position: 'absolute', bottom: '-40px', color: '#10b981', fontSize: '0.7rem', fontWeight: 'bold' }}>
                                            ▲<br/>FRONT
                                        </div>
                                    )}
                                    {i === queue.length - 1 && (
                                        <div style={{ position: 'absolute', bottom: '-40px', right: 0, color: '#00e5ff', fontSize: '0.7rem', fontWeight: 'bold' }}>
                                            ▲<br/>REAR
                                        </div>
                                    )}
                                </div>
                            ))}
                            {queue.length === 0 && <div style={{ color: '#334155', margin: 'auto', letterSpacing: '4px', fontSize: '1.5rem', fontWeight: 'bold', opacity: 0.2 }}>EMPTY_BUFFER</div>}
                        </div>
                    </div>

                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>数据流控制 // FLOW_CTRL</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <label style={{ display: 'block', fontSize: '0.6rem', color: '#64748b', marginBottom: '8px' }}>INPUT_STREAM</label>
                                    <input 
                                        type="text" 
                                        value={inputValue} 
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Enter packet ID..."
                                        disabled={animating}
                                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#10b981', fontSize: '1.2rem', outline: 'none', fontFamily: 'monospace' }}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button className="btn-glow" onClick={enqueue} disabled={animating} style={{ flex: 1, margin: 0, padding: '12px', borderColor: '#10b981', color: '#10b981' }}>ENQUEUE</button>
                                    <button className="btn-glow" onClick={dequeue} disabled={animating} style={{ flex: 1, margin: 0, padding: '12px', borderColor: '#ff2a5f', color: '#ff2a5f' }}>DEQUEUE</button>
                                </div>
                            </div>
                        </div>

                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>硬件监控 // HARDWARE_MON</h4>
                            <div style={{ 
                                flex: 1, background: '#020617', padding: '20px', borderRadius: '12px',
                                border: '1px solid rgba(16, 185, 129, 0.1)', position: 'relative',
                                overflow: 'hidden'
                            }}>
                                <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '10px' }}>&gt; IO_STATUS</div>
                                <div style={{ color: '#10b981', fontFamily: 'monospace', fontSize: '0.9rem', minHeight: '60px' }}>
                                    {status}
                                </div>
                                {animating && (
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, height: '2px', background: '#10b981', width: '100%', animation: 'progress 0.8s ease-in-out infinite' }}></div>
                                )}
                            </div>
                            
                            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <div style={{ fontSize: '0.6rem', color: '#475569' }}>OCCUPANCY</div>
                                    <div style={{ color: '#fff', fontWeight: 'bold' }}>{Math.round((queue.length / 6) * 100)}%</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.6rem', color: '#475569' }}>BUFFER_STATE</div>
                                    <div style={{ color: queue.length >= 5 ? '#f59e0b' : '#10b981', fontWeight: 'bold' }}>{queue.length >= 5 ? 'CRITICAL' : 'STABLE'}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                .exit-anim {
                    transform: translateX(-150px) scale(0.5);
                    opacity: 0;
                }
                @keyframes progress {
                    0% { width: 0; left: 0; }
                    50% { width: 100%; left: 0; }
                    100% { width: 0; left: 100%; }
                }
            `}} />
        </div>
    );
};

export default QueueLab;

