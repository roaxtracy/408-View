import React, { useState } from 'react';

const HashTableLab = () => {
    const tableSize = 11;
    const [table, setTable] = useState(Array(tableSize).fill(null));
    const [inputValue, setInputValue] = useState('');
    const [status, setStatus] = useState('READY');
    const [activeIndex, setActiveIndex] = useState(-1);
    const [collisionCount, setCollisionCount] = useState(0);

    const hash = (key) => key % tableSize;

    const insert = async () => {
        const val = parseInt(inputValue);
        if (isNaN(val)) return;

        setStatus(`INSERTING ${val}...`);
        let h = hash(val);
        let collisions = 0;

        for (let i = 0; i < tableSize; i++) {
            let idx = (h + i) % tableSize;
            setActiveIndex(idx);
            await new Promise(r => setTimeout(r, 600));

            if (table[idx] === null) {
                const newTable = [...table];
                newTable[idx] = val;
                setTable(newTable);
                setStatus(`SUCCESS: PLACED ${val} AT INDEX ${idx}`);
                setActiveIndex(-1);
                setCollisionCount(prev => prev + collisions);
                setInputValue('');
                return;
            } else {
                collisions++;
                setStatus(`COLLISION AT ${idx}! TRYING NEXT...`);
            }
        }

        setStatus('TABLE FULL!');
        setActiveIndex(-1);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>散列表实验室 (Hash Table - Linear Probing)</h3>
                    <div className="badge">SEARCH ALGO // HASHING</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, padding: '20px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, 1fr)', gap: '10px' }}>
                            {table.map((v, i) => (
                                <div key={i} style={{ textAlign: 'center' }}>
                                    <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '5px' }}>{i}</div>
                                    <div style={{ 
                                        height: '60px', background: activeIndex === i ? '#f59e0b' : (v !== null ? 'rgba(0, 229, 255, 0.2)' : '#0f172a'),
                                        border: activeIndex === i ? '2px solid #fff' : '1px solid #1e293b',
                                        borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#fff', fontWeight: 'bold', transition: 'all 0.3s',
                                        boxShadow: activeIndex === i ? '0 0 15px #f59e0b' : 'none'
                                    }}>
                                        {v}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: '40px', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '8px' }}>
                            <h4 style={{ color: '#00e5ff', fontSize: '0.9rem', marginBottom: '10px' }}>核心原理:</h4>
                            <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.6' }}>
                                1. <b>哈希函数</b>: H(key) = key % 11<br/>
                                2. <b>冲突处理</b>: 采用线性探测法 (Linear Probing)。当发生冲突时，依次检查下一个单元。<br/>
                                3. <b>查找长度</b>: 成功/失败的平均查找长度是 408 考研的计算重点。
                            </p>
                        </div>
                    </div>

                    <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel">
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>插入数据 // INSERT</h4>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input 
                                    type="number" 
                                    value={inputValue} 
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="输入数值..."
                                    style={{ flex: 1, background: '#0f172a', border: '1px solid #00e5ff', color: '#fff', padding: '8px', borderRadius: '4px' }}
                                />
                                <button className="btn-glow" onClick={insert} style={{ margin: 0 }}>插入</button>
                            </div>
                        </div>

                        <div className="ds-control-panel" style={{ flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>系统状态 // STATUS</h4>
                            <div style={{ color: '#00e5ff', fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.4' }}>
                                {"> "}{status}
                            </div>
                            <div style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '15px' }}>
                                <div style={{ color: '#64748b', fontSize: '0.7rem' }}>累计冲突次数:</div>
                                <div style={{ fontSize: '1.5rem', color: '#f59e0b', fontWeight: 'bold' }}>{collisionCount}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HashTableLab;
