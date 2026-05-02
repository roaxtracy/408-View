import React, { useState, useEffect } from 'react';

const StackLab = () => {
    const [stack, setStack] = useState(['DATA_A', 'DATA_B']);
    const [inputValue, setInputValue] = useState('');
    const [status, setStatus] = useState('SYSTEM_READY');
    const [animating, setAnimating] = useState(false);
    const [flyingElement, setFlyingElement] = useState(null); // { val: string, x: number, y: number, type: 'push' | 'pop' }

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const push = async () => {
        if (!inputValue || animating) return;
        if (stack.length >= 7) {
            setStatus('WARNING: STACK_OVERFLOW_DETECTED');
            return;
        }

        setAnimating(true);
        setStatus(`EXECUTING PUSH: ${inputValue}`);
        
        // Visual flight sequence
        setFlyingElement({ val: inputValue, type: 'push' });
        await sleep(1000);
        
        setStack(prev => [...prev, inputValue]);
        setFlyingElement(null);
        setInputValue('');
        setStatus(`PUSH_COMPLETE: ADDR_0x0${stack.length}`);
        setAnimating(false);
    };

    const pop = async () => {
        if (stack.length === 0 || animating) {
            setStatus('WARNING: STACK_UNDERFLOW_DETECTED');
            return;
        }

        setAnimating(true);
        const poppedVal = stack[stack.length - 1];
        setStatus(`EXECUTING POP: ${poppedVal}`);
        
        // Remove from stack state first but keep in flight
        setStack(prev => prev.slice(0, -1));
        setFlyingElement({ val: poppedVal, type: 'pop' });
        
        await sleep(1000);
        setFlyingElement(null);
        setStatus(`POP_COMPLETE: ${poppedVal}_DISCARDED`);
        setAnimating(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#ff2a5f', borderRadius: '50%', boxShadow: '0 0 10px #ff2a5f' }}></div>
                        <h3>栈实验室 (LIFO Architecture)</h3>
                    </div>
                    <div className="badge">LINEAR // LAST-IN FIRST-OUT</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px', minHeight: '500px' }}>
                    <div className="canvas-area" style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '60px' }}>
                        {/* Stack Container */}
                        <div style={{ 
                            width: '240px', height: '380px', border: '3px solid rgba(0, 229, 255, 0.2)', 
                            borderTop: 'none', borderRadius: '0 0 16px 16px', position: 'relative',
                            background: 'linear-gradient(to top, rgba(0, 229, 255, 0.05), transparent)',
                            display: 'flex', flexDirection: 'column-reverse', gap: '10px', padding: '15px'
                        }}>
                            {/* Grid Lines for Depth */}
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, pointerEvents: 'none', backgroundImage: 'radial-gradient(#00e5ff 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
                            
                            {stack.map((item, i) => (
                                <div key={i} className="stack-item animate-pop-in" style={{ 
                                    height: '45px', background: 'rgba(0, 229, 255, 0.1)', 
                                    border: '1px solid #00e5ff', color: '#fff', fontWeight: 'bold',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    borderRadius: '4px', textShadow: '0 0 8px rgba(0, 229, 255, 0.5)',
                                    position: 'relative'
                                }}>
                                    <span style={{ position: 'absolute', left: '-40px', color: '#475569', fontSize: '0.6rem', fontFamily: 'monospace' }}>[{i}]</span>
                                    {item}
                                </div>
                            ))}

                            {/* Top Pointer */}
                            {stack.length > 0 && !animating && (
                                <div style={{ 
                                    position: 'absolute', right: '-80px', 
                                    bottom: `${(stack.length - 1) * 55 + 25}px`,
                                    color: '#00e5ff', fontSize: '0.8rem', fontWeight: 'bold',
                                    display: 'flex', alignItems: 'center', gap: '10px',
                                    transition: 'bottom 0.4s ease-out'
                                }}>
                                    <span style={{ fontSize: '1.2rem' }}>←</span> TOP
                                </div>
                            )}
                        </div>

                        {/* Base Label */}
                        <div style={{ position: 'absolute', bottom: '20px', color: '#475569', fontSize: '0.7rem', letterSpacing: '2px' }}>BOTTOM_ANCHOR // 0x0000</div>

                        {/* Flying Element Animation */}
                        {flyingElement && (
                            <div className={`flying-block ${flyingElement.type}`} style={{
                                position: 'absolute',
                                width: '210px', height: '45px',
                                background: 'rgba(0, 229, 255, 0.4)',
                                border: '2px solid #00e5ff',
                                borderRadius: '4px',
                                color: '#fff', fontWeight: 'bold',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 0 20px rgba(0, 229, 255, 0.6)',
                                zIndex: 100,
                                left: '50%',
                                marginLeft: '-105px',
                                bottom: flyingElement.type === 'push' ? '450px' : `${(stack.length) * 55 + 25}px`,
                                animation: flyingElement.type === 'push' ? 
                                    `pushFlight 1s cubic-bezier(0.4, 0, 0.2, 1) forwards` : 
                                    `popFlight 1s cubic-bezier(0.4, 0, 0.2, 1) forwards`
                            }}>
                                {flyingElement.val}
                            </div>
                        )}
                    </div>

                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>指令输入 // COMMAND_IN</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <label style={{ display: 'block', fontSize: '0.6rem', color: '#64748b', marginBottom: '8px' }}>DATA_PACKET</label>
                                    <input 
                                        type="text" 
                                        value={inputValue} 
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Enter data..."
                                        disabled={animating}
                                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#00e5ff', fontSize: '1.2rem', outline: 'none', fontFamily: 'monospace' }}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button className="btn-glow" onClick={push} disabled={animating} style={{ flex: 1, margin: 0, padding: '12px' }}>PUSH</button>
                                    <button className="btn-glow" onClick={pop} disabled={animating} style={{ flex: 1, margin: 0, padding: '12px', borderColor: '#ff2a5f', color: '#ff2a5f' }}>POP</button>
                                </div>
                            </div>
                        </div>

                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>系统监视 // MONITOR</h4>
                            <div style={{ 
                                flex: 1, background: '#020617', padding: '20px', borderRadius: '12px',
                                border: '1px solid rgba(0, 229, 255, 0.1)', position: 'relative',
                                overflow: 'hidden'
                            }}>
                                <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '10px' }}>&gt; STATUS_LOG</div>
                                <div style={{ color: '#00e5ff', fontFamily: 'monospace', fontSize: '0.9rem', minHeight: '60px' }}>
                                    {status}
                                </div>
                                {animating && (
                                    <div className="scanline" style={{ 
                                        position: 'absolute', top: 0, left: 0, right: 0, height: '2px', 
                                        background: 'rgba(0, 229, 255, 0.5)', boxShadow: '0 0 10px #00e5ff',
                                        animation: 'scan 2s linear infinite'
                                    }}></div>
                                )}
                            </div>
                            
                            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.6rem', color: '#475569' }}>SIZE</div>
                                    <div style={{ color: '#fff', fontWeight: 'bold' }}>{stack.length}/7</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.6rem', color: '#475569' }}>POINTER</div>
                                    <div style={{ color: '#00e5ff', fontWeight: 'bold' }}>{stack.length > 0 ? `0x0${stack.length - 1}` : 'NULL'}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes pushFlight {
                    0% { transform: translateY(0) scale(1.1); opacity: 0; }
                    20% { opacity: 1; }
                    100% { transform: translateY(${450 - (stack.length * 55 + 25)}px) scale(1); opacity: 1; }
                }
                @keyframes popFlight {
                    0% { transform: translateY(0) scale(1); opacity: 1; }
                    80% { opacity: 1; }
                    100% { transform: translateY(-400px) scale(0.8); opacity: 0; }
                }
                @keyframes scan {
                    from { top: 0; }
                    to { top: 100%; }
                }
            `}} />
        </div>
    );
};

export default StackLab;

