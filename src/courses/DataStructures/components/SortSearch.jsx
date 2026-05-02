import React, { useState } from 'react';

const SortSearchLab = () => {
    const [arr, setArr] = useState([45, 23, 89, 12, 67, 34, 56, 10]);
    const [sorting, setSorting] = useState(false);
    const [compareIdx, setCompareIdx] = useState([-1, -1]);
    const [sortedIdx, setSortedIdx] = useState([]);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const bubbleSort = async () => {
        setSorting(true);
        setSortedIdx([]);
        let tempArr = [...arr];
        let n = tempArr.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                setCompareIdx([j, j + 1]);
                await sleep(300);
                if (tempArr[j] > tempArr[j + 1]) {
                    [tempArr[j], tempArr[j + 1]] = [tempArr[j + 1], tempArr[j]];
                    setArr([...tempArr]);
                }
            }
            setSortedIdx(prev => [...prev, n - i - 1]);
        }
        setSortedIdx(prev => [...prev, 0]);
        setCompareIdx([-1, -1]);
        setSorting(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>排序算法演练场</h3>
                    <div className="badge">TIME COMPLEXITY: O(N^2)</div>
                </div>
                <div className="blueprint-content">
                    <div className="input-group-row" style={{ marginBottom: '30px', display: 'flex', gap: '20px' }}>
                        <button className="btn-glow" onClick={bubbleSort} disabled={sorting}>启动冒泡排序</button>
                        <button className="btn-glow" style={{ borderColor: '#64748b', color: '#64748b' }} onClick={() => { setArr([45, 23, 89, 12, 67, 34, 56, 10]); setSortedIdx([]); }} disabled={sorting}>重置序列</button>
                    </div>

                    <div style={{ 
                        height: '250px', display: 'flex', alignItems: 'flex-end', gap: '10px', 
                        padding: '30px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        {arr.map((v, i) => {
                            const isComparing = compareIdx.includes(i);
                            const isSorted = sortedIdx.includes(i);
                            return (
                                <div key={i} style={{ 
                                    flex: 1, 
                                    height: `${(v / 100) * 100}%`, 
                                    background: isComparing ? '#f59e0b' : (isSorted ? '#10b981' : 'rgba(0, 229, 255, 0.3)'),
                                    border: '1px solid #00e5ff',
                                    borderRadius: '4px 4px 0 0',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#fff', fontSize: '0.8rem', fontWeight: 'bold',
                                    transition: 'all 0.3s'
                                }}>
                                    {v}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SortSearchLab;
