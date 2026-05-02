import React, { useState } from 'react';

const MergeSortLab = () => {
    const [arr, setArr] = useState([38, 27, 43, 3, 9, 82, 10]);
    const [steps, setSteps] = useState([]);
    const [sorting, setSorting] = useState(false);
    const [activeRange, setActiveRange] = useState([-1, -1]);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const merge = async (array, l, m, r) => {
        let n1 = m - l + 1;
        let n2 = r - m;
        let L = array.slice(l, m + 1);
        let R = array.slice(m + 1, r + 1);

        let i = 0, j = 0, k = l;
        setActiveRange([l, r]);
        await sleep(800);

        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) {
                array[k] = L[i];
                i++;
            } else {
                array[k] = R[j];
                j++;
            }
            setArr([...array]);
            k++;
            await sleep(400);
        }

        while (i < n1) {
            array[k] = L[i];
            i++;
            k++;
            setArr([...array]);
            await sleep(400);
        }

        while (j < n2) {
            array[k] = R[j];
            j++;
            k++;
            setArr([...array]);
            await sleep(400);
        }
    };

    const sort = async (array, l, r) => {
        if (l >= r) return;
        let m = Math.floor(l + (r - l) / 2);
        await sort(array, l, m);
        await sort(array, m + 1, r);
        await merge(array, l, m, r);
    };

    const runSort = async () => {
        setSorting(true);
        let tempArr = [...arr];
        await sort(tempArr, 0, tempArr.length - 1);
        setActiveRange([-1, -1]);
        setSorting(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>归并排序实验室 (Merge Sort)</h3>
                    <div className="badge">SORT ALGO // STABLE // O(N LOG N)</div>
                </div>

                <div className="blueprint-content">
                    <div style={{ marginBottom: '30px', display: 'flex', gap: '20px' }}>
                        <button className="btn-glow" onClick={runSort} disabled={sorting}>启动归并排序</button>
                        <button className="btn-glow" style={{ borderColor: '#64748b', color: '#64748b' }} onClick={() => { setArr([38, 27, 43, 3, 9, 82, 10]); }} disabled={sorting}>重置序列</button>
                    </div>

                    <div style={{ 
                        height: '350px', display: 'flex', alignItems: 'flex-end', gap: '20px', 
                        padding: '40px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.05)', position: 'relative'
                    }}>
                        {arr.map((v, i) => {
                            const inActiveRange = i >= activeRange[0] && i <= activeRange[1];
                            return (
                                <div key={i} style={{ 
                                    flex: 1, 
                                    height: `${(v / 100) * 100}%`, 
                                    background: inActiveRange ? '#00e5ff' : 'rgba(0, 229, 255, 0.2)',
                                    border: inActiveRange ? '2px solid #fff' : '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '6px 6px 0 0',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#fff', fontSize: '0.9rem', fontWeight: 'bold',
                                    transition: 'all 0.4s',
                                    boxShadow: inActiveRange ? '0 0 20px rgba(0, 229, 255, 0.3)' : 'none'
                                }}>
                                    {v}
                                </div>
                            );
                        })}
                    </div>

                    <div style={{ marginTop: '20px', color: '#64748b', fontSize: '0.85rem' }}>
                        <p>▶ <b style={{color:'#00e5ff'}}>蓝色高亮</b>: 当前正在执行合并 (Merge) 的子区间。归并排序采用分治法，具有稳定性且时间复杂度始终为 O(n log n)。</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MergeSortLab;
