import React, { useState } from 'react';

const SeqListLab = () => {
    const maxSize = 10;
    const [list, setList] = useState([10, 20, 30, 40, 50]);
    const [inputValue, setInputValue] = useState('');
    const [insertIdx, setInsertIdx] = useState('');
    const [status, setStatus] = useState('READY');
    const [animating, setAnimating] = useState(false);
    const [activeIndices, setActiveIndices] = useState([]);
    const [actionType, setActionType] = useState(null); // 'insert', 'remove', 'shift'

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const insert = async () => {
        const val = parseInt(inputValue);
        const idx = parseInt(insertIdx);
        
        if (isNaN(val) || isNaN(idx)) {
            setStatus('ERROR: INVALID INPUT');
            return;
        }
        if (idx < 0 || idx > list.length) {
            setStatus('ERROR: INDEX OUT OF BOUNDS');
            return;
        }
        if (list.length >= maxSize) {
            setStatus('ERROR: LIST FULL');
            return;
        }

        setAnimating(true);
        setActionType('insert');
        setStatus(`PREPARING TO INSERT ${val} AT INDEX ${idx}...`);
        setActiveIndices([idx]);
        await sleep(800);

        // Step: Shifting
        if (idx < list.length) {
            setStatus('SHIFTING ELEMENTS TO THE RIGHT...');
            setActionType('shift');
            let newList = [...list];
            // Visual shift simulation
            for (let i = list.length; i > idx; i--) {
                setActiveIndices([i - 1, i]);
                await sleep(500);
                newList[i] = newList[i - 1];
                setList([...newList]);
            }
        }

        // Final step: Place element
        setStatus(`PLACING ${val} AT INDEX ${idx}...`);
        setActionType('insert');
        setActiveIndices([idx]);
        await sleep(600);
        
        const finalNodes = [...list];
        finalNodes.splice(idx, 1, val); // Since we shifted manually, we just overwrite the gap
        // Actually, the manual shift above already created the gap if handled correctly.
        // Let's re-calculate to be safe.
        const resultList = [...list];
        resultList.splice(idx, 0, val);
        setList(resultList.slice(0, maxSize));
        
        setStatus(`SUCCESS: INSERTED ${val} AT INDEX ${idx}`);
        setActiveIndices([]);
        setAnimating(false);
        setInputValue('');
        setInsertIdx('');
    };

    const remove = async (idx) => {
        if (animating) return;
        
        setAnimating(true);
        setActionType('remove');
        const removed = list[idx];
        setStatus(`PREPARING TO REMOVE ${removed} FROM INDEX ${idx}...`);
        setActiveIndices([idx]);
        await sleep(800);

        // Step: Shifting left
        setStatus('SHIFTING ELEMENTS TO THE LEFT...');
        setActionType('shift');
        let newList = [...list];
        for (let i = idx; i < list.length - 1; i++) {
            setActiveIndices([i, i + 1]);
            await sleep(500);
            newList[i] = newList[i + 1];
            setList([...newList]);
        }

        // Final step: Shrink
        setStatus('REMOVING LAST ELEMENT...');
        await sleep(400);
        setList(prev => prev.slice(0, -1));
        
        setStatus(`SUCCESS: REMOVED ${removed} FROM INDEX ${idx}`);
        setActiveIndices([]);
        setAnimating(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#00e5ff', borderRadius: '50%', boxShadow: '0 0 10px #00e5ff' }}></div>
                        <h3>顺序表实验室 (Sequential List)</h3>
                    </div>
                    <div className="badge">LINEAR STRUCTURE // O(N) IMPACT</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {/* Memory Address Visualization */}
                        <div style={{ display: 'flex', gap: '8px', padding: '10px', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', border: '1px solid rgba(0, 229, 255, 0.1)' }}>
                            {Array(maxSize).fill(0).map((_, i) => {
                                const val = list[i];
                                const isEmpty = i >= list.length;
                                const isActive = activeIndices.includes(i);
                                
                                let bgColor = 'rgba(255,255,255,0.02)';
                                let borderColor = 'rgba(255,255,255,0.05)';
                                
                                if (isActive) {
                                    if (actionType === 'insert') { bgColor = 'rgba(16, 185, 129, 0.2)'; borderColor = '#10b981'; }
                                    else if (actionType === 'remove') { bgColor = 'rgba(244, 63, 94, 0.2)'; borderColor = '#f43f5e'; }
                                    else if (actionType === 'shift') { bgColor = 'rgba(245, 158, 11, 0.2)'; borderColor = '#f59e0b'; }
                                } else if (!isEmpty) {
                                    bgColor = 'rgba(0, 229, 255, 0.05)';
                                    borderColor = 'rgba(0, 229, 255, 0.3)';
                                }

                                return (
                                    <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                                        <div style={{ color: isActive ? '#00e5ff' : '#475569', fontSize: '0.65rem', marginBottom: '8px', fontFamily: 'monospace' }}>
                                            0x{i.toString(16).toUpperCase()}
                                        </div>
                                        <div style={{ 
                                            height: '80px', 
                                            background: bgColor,
                                            border: `1px solid ${borderColor}`,
                                            borderRadius: '6px', 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center',
                                            color: isEmpty ? '#1e293b' : '#fff', 
                                            fontWeight: 'bold', 
                                            fontSize: '1.4rem',
                                            position: 'relative',
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                            boxShadow: isActive ? `0 0 15px ${borderColor}44` : 'none',
                                            transform: isActive ? 'scale(1.05)' : 'scale(1)'
                                        }}>
                                            {val}
                                            {!isEmpty && !animating && (
                                                <button 
                                                    onClick={() => remove(i)}
                                                    className="btn-close-small"
                                                    style={{ position: 'absolute', top: '-8px', right: '-8px', width: '20px', height: '20px', borderRadius: '50%', background: '#f43f5e', border: 'none', color: '#fff', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.8 }}
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                        <div style={{ color: '#334155', fontSize: '0.7rem', marginTop: '8px' }}>[{i}]</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Complexity Info */}
                        <div style={{ 
                            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', 
                            padding: '25px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px',
                            borderLeft: '4px solid #00e5ff'
                        }}>
                            <div>
                                <h4 style={{ color: '#00e5ff', fontSize: '0.8rem', marginBottom: '10px', textTransform: 'uppercase' }}>存储特性 // STORAGE</h4>
                                <ul style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.8', listStyle: 'none', padding: 0 }}>
                                    <li><span style={{ color: '#00e5ff' }}>•</span> 物理地址连续，逻辑相邻物理也相邻</li>
                                    <li><span style={{ color: '#00e5ff' }}>•</span> 支持 <b>随机访问</b> (Random Access)</li>
                                    <li><span style={{ color: '#00e5ff' }}>•</span> 静态分配或动态分配内存</li>
                                </ul>
                            </div>
                            <div>
                                <h4 style={{ color: '#f59e0b', fontSize: '0.8rem', marginBottom: '10px', textTransform: 'uppercase' }}>时间复杂度 // COMPLEXITY</h4>
                                <ul style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.8', listStyle: 'none', padding: 0 }}>
                                    <li><span style={{ color: '#f59e0b' }}>•</span> 查找元素: <b>O(1)</b> (按序号)</li>
                                    <li><span style={{ color: '#f59e0b' }}>•</span> 插入元素: <b>O(n)</b> (平均移动 n/2)</li>
                                    <li><span style={{ color: '#f59e0b' }}>•</span> 删除元素: <b>O(n)</b> (平均移动 (n-1)/2)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '20px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>数据注入 // DATA INJECTION</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ position: 'relative' }}>
                                    <label style={{ position: 'absolute', top: '-8px', left: '10px', background: '#0f172a', padding: '0 5px', fontSize: '0.6rem', color: '#64748b' }}>VALUE</label>
                                    <input 
                                        type="number" 
                                        value={inputValue} 
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Enter value..."
                                        disabled={animating}
                                        style={{ width: '100%', background: 'transparent', border: '1px solid #1e293b', color: '#fff', padding: '12px', borderRadius: '4px', outline: 'none' }}
                                    />
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <label style={{ position: 'absolute', top: '-8px', left: '10px', background: '#0f172a', padding: '0 5px', fontSize: '0.6rem', color: '#64748b' }}>INDEX</label>
                                    <input 
                                        type="number" 
                                        value={insertIdx} 
                                        onChange={(e) => setInsertIdx(e.target.value)}
                                        placeholder={`Range: 0 - ${list.length}`}
                                        disabled={animating}
                                        style={{ width: '100%', background: 'transparent', border: '1px solid #1e293b', color: '#fff', padding: '12px', borderRadius: '4px', outline: 'none' }}
                                    />
                                </div>
                                <button className="btn-glow" onClick={insert} disabled={animating} style={{ margin: 0, padding: '12px' }}>
                                    {animating ? '执行中...' : '插入节点 (INSERT)'}
                                </button>
                            </div>
                        </div>

                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>运行日志 // KERNEL LOG</h4>
                            <div style={{ 
                                flex: 1, background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '8px', 
                                border: '1px solid rgba(0, 229, 255, 0.1)', fontFamily: 'monospace', fontSize: '0.8rem'
                            }}>
                                <div style={{ color: animating ? '#00e5ff' : '#64748b', marginBottom: '5px' }}>
                                    [{new Date().toLocaleTimeString()}] SYS_READY
                                </div>
                                <div style={{ color: '#fff', lineHeight: '1.4' }}>
                                    <span style={{ color: '#00e5ff' }}>&gt;</span> {status}
                                </div>
                                {animating && (
                                    <div style={{ marginTop: '10px', height: '2px', background: 'rgba(0, 229, 255, 0.1)', position: 'relative', overflow: 'hidden' }}>
                                        <div className="loading-bar-anim" style={{ 
                                            position: 'absolute', height: '100%', background: '#00e5ff', width: '30%',
                                            animation: 'loadingSweep 1.5s infinite'
                                        }}></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes loadingSweep {
                    0% { left: -30%; }
                    100% { left: 100%; }
                }
                .btn-close-small:hover {
                    transform: scale(1.2);
                    background: #ff2a5f !important;
                    box-shadow: 0 0 10px #ff2a5f;
                }
            `}} />
        </div>
    );
};

export default SeqListLab;

