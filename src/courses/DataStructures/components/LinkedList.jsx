import React, { useState } from 'react';

const LinkedListLab = () => {
    const [nodes, setNodes] = useState([
        { id: '1001', value: 10, next: '1002' },
        { id: '1002', value: 20, next: '1003' },
        { id: '1003', value: 30, next: null }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [inputIndex, setInputIndex] = useState('');
    const [status, setStatus] = useState('SYSTEM_READY');
    const [animating, setAnimating] = useState(false);
    const [pointerIdx, setPointerIdx] = useState(-1);
    const [activeAction, setActiveAction] = useState(null); // 'insert', 'remove'

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const insertAtIndex = async () => {
        const val = parseInt(inputValue);
        const idx = parseInt(inputIndex);
        if (isNaN(val) || isNaN(idx) || idx < 0 || idx > nodes.length || animating) return;

        setAnimating(true);
        setActiveAction('insert');
        setStatus(`SEARCHING_TARGET_INDEX: ${idx}...`);

        // Step 1: Pointer Scan
        for (let i = 0; i <= idx; i++) {
            setPointerIdx(i);
            setStatus(`POINTER AT ADDR_0x${nodes[i]?.id || 'NEW'} (INDEX: ${i})`);
            await sleep(600);
            if (i === idx) break;
        }

        // Step 2: Insertion Animation
        setStatus(`REWRITING_POINTERS...`);
        await sleep(800);

        const newNode = { id: Math.floor(Math.random() * 9000 + 1000).toString(), value: val, next: null };
        const newNodes = [...nodes];
        
        if (idx === 0) {
            newNode.next = nodes[0]?.id || null;
            newNodes.unshift(newNode);
        } else {
            newNode.next = nodes[idx]?.id || null;
            newNodes[idx - 1] = { ...newNodes[idx - 1], next: newNode.id };
            newNodes.splice(idx, 0, newNode);
        }

        setNodes(newNodes);
        setStatus(`INSERT_SUCCESS: NODE_${val}_LINKED`);
        setPointerIdx(-1);
        setAnimating(false);
        setInputValue('');
        setInputIndex('');
    };

    const removeAtIndex = async (idx) => {
        if (animating || nodes.length === 0) return;

        setAnimating(true);
        setActiveAction('remove');
        setStatus(`SEARCHING_NODE_FOR_DELETION: INDEX_${idx}...`);

        for (let i = 0; i <= idx; i++) {
            setPointerIdx(i);
            await sleep(600);
        }

        setStatus(`DECOUPLING_NODE...`);
        await sleep(800);

        const newNodes = [...nodes];
        if (idx === 0) {
            newNodes.shift();
        } else {
            newNodes[idx - 1] = { ...newNodes[idx - 1], next: nodes[idx].next };
            newNodes.splice(idx, 1);
        }

        setNodes(newNodes);
        setStatus(`REMOVE_SUCCESS: MEMORY_RELEASED`);
        setPointerIdx(-1);
        setAnimating(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#00e5ff', borderRadius: '50%', boxShadow: '0 0 10px #00e5ff' }}></div>
                        <h3>链表实验室 (Linked Memory Space)</h3>
                    </div>
                    <div className="badge">POINTER-BASED // O(N) SEARCH</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px', minHeight: '500px' }}>
                    <div className="canvas-area" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '60px', overflowX: 'auto', position: 'relative' }}>
                        
                        {/* Start Anchor */}
                        <div style={{ minWidth: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                            <div style={{ color: '#475569', fontSize: '0.6rem', fontFamily: 'monospace' }}>HEAD_PTR</div>
                            <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #00e5ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ width: '6px', height: '6px', background: '#00e5ff', borderRadius: '50%' }}></div>
                            </div>
                            <div style={{ color: '#00e5ff', fontSize: '1.5rem' }}>⮕</div>
                        </div>

                        {nodes.map((node, i) => {
                            const isPointerHere = pointerIdx === i;
                            return (
                                <React.Fragment key={node.id}>
                                    <div style={{ 
                                        minWidth: '140px', height: '100px', 
                                        border: `2px solid ${isPointerHere ? '#00e5ff' : 'rgba(0, 229, 255, 0.3)'}`,
                                        display: 'flex', background: isPointerHere ? 'rgba(0, 229, 255, 0.1)' : 'rgba(15, 23, 42, 0.6)',
                                        borderRadius: '8px', position: 'relative',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        transform: isPointerHere ? 'scale(1.1) translateY(-10px)' : 'scale(1)',
                                        boxShadow: isPointerHere ? '0 10px 30px rgba(0, 229, 255, 0.2)' : 'none'
                                    }}>
                                        {/* Data Field */}
                                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', fontWeight: 'bold', color: '#fff', borderRight: '1px solid rgba(0, 229, 255, 0.1)' }}>
                                            {node.value}
                                        </div>
                                        {/* Next Pointer Field */}
                                        <div style={{ width: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0, 229, 255, 0.05)' }}>
                                            <div style={{ 
                                                width: '12px', height: '12px', borderRadius: '50%', 
                                                background: node.next ? '#00e5ff' : '#475569',
                                                boxShadow: node.next ? '0 0 10px #00e5ff' : 'none'
                                            }}></div>
                                        </div>

                                        {/* Address Label */}
                                        <div style={{ position: 'absolute', bottom: '-25px', left: '0', width: '100%', textAlign: 'center', fontSize: '0.65rem', color: '#475569', fontFamily: 'monospace' }}>
                                            ADDR: 0x{node.id}
                                        </div>

                                        {/* Pointer Indicator */}
                                        {isPointerHere && (
                                            <div style={{ position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', color: '#00e5ff', fontWeight: 'bold', fontSize: '0.8rem', animation: 'bounce 1s infinite' }}>
                                                P
                                            </div>
                                        )}

                                        {/* Quick Delete */}
                                        {!animating && (
                                            <button 
                                                onClick={() => removeAtIndex(i)}
                                                style={{ position: 'absolute', top: '-10px', right: '-10px', width: '22px', height: '22px', borderRadius: '50%', background: '#ff2a5f', border: 'none', color: '#fff', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                    
                                    {/* Arrow */}
                                    <div style={{ 
                                        minWidth: '60px', color: '#00e5ff', fontSize: '1.8rem', 
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        opacity: node.next ? 1 : 0.2
                                    }}>
                                        {node.next ? '⮕' : '⊘'}
                                    </div>
                                </React.Fragment>
                            );
                        })}

                        {nodes.length === 0 && <div style={{ color: '#334155', letterSpacing: '2px' }}>EMPTY_LIST</div>}
                    </div>

                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>节点操作 // NODE_OPS</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <label style={{ display: 'block', fontSize: '0.6rem', color: '#64748b', marginBottom: '8px' }}>VALUE</label>
                                    <input 
                                        type="number" value={inputValue} onChange={e => setInputValue(e.target.value)}
                                        placeholder="Value" disabled={animating}
                                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#00e5ff', fontSize: '1.2rem', outline: 'none' }}
                                    />
                                </div>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <label style={{ display: 'block', fontSize: '0.6rem', color: '#64748b', marginBottom: '8px' }}>INDEX</label>
                                    <input 
                                        type="number" value={inputIndex} onChange={e => setInputIndex(e.target.value)}
                                        placeholder={`0 - ${nodes.length}`} disabled={animating}
                                        style={{ width: '100%', background: 'transparent', border: 'none', color: '#00e5ff', fontSize: '1.2rem', outline: 'none' }}
                                    />
                                </div>
                                <button className="btn-glow" onClick={insertAtIndex} disabled={animating} style={{ margin: 0 }}>执行插入 (INSERT)</button>
                            </div>
                        </div>

                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>状态监控 // STATUS</h4>
                            <div style={{ background: '#020617', padding: '15px', borderRadius: '8px', border: '1px solid rgba(0, 229, 255, 0.1)', fontFamily: 'monospace' }}>
                                <div style={{ color: '#64748b', fontSize: '0.7rem' }}>&gt; {status}</div>
                                {animating && <div className="loading-dots" style={{ color: '#00e5ff', marginTop: '10px' }}>PROCESSING...</div>}
                            </div>
                            
                            <div style={{ marginTop: '30px' }}>
                                <h5 style={{ color: '#475569', fontSize: '0.65rem', marginBottom: '10px' }}>性能参数 // PERF</h5>
                                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                        <span>Time Complexity:</span>
                                        <span style={{ color: '#f59e0b' }}>O(n)</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span>Space Complexity:</span>
                                        <span style={{ color: '#00e5ff' }}>O(1)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes bounce {
                    0%, 100% { transform: translate(-50%, 0); }
                    50% { transform: translate(-50%, -10px); }
                }
                .loading-dots:after {
                    content: '.';
                    animation: dots 1.5s steps(5, end) infinite;
                }
                @keyframes dots {
                    0%, 20% { content: '.'; }
                    40% { content: '..'; }
                    60% { content: '...'; }
                    80%, 100% { content: ''; }
                }
            `}} />
        </div>
    );
};

export default LinkedListLab;

