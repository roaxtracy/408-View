import React, { useState } from 'react';

const QuickSortLab = () => {
    const [arr, setArr] = useState([45, 23, 89, 12, 67, 34, 56, 10]);
    const [sorting, setSorting] = useState(false);
    const [pivotIdx, setPivotIdx] = useState(-1);
    const [compareIdx, setCompareIdx] = useState([-1, -1]);
    const [sortedIdx, setSortedIdx] = useState(new Set());

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const quickSort = async (array, left, right) => {
        if (left >= right) {
            if (left === right) setSortedIdx(prev => new Set([...prev, left]));
            return;
        }

        let pivot = array[left];
        setPivotIdx(left);
        await sleep(800);

        let i = left, j = right;
        while (i < j) {
            while (i < j && array[j] >= pivot) {
                setCompareIdx([i, j]);
                await sleep(300);
                j--;
            }
            array[i] = array[j];
            setArr([...array]);
            
            while (i < j && array[i] <= pivot) {
                setCompareIdx([i, j]);
                await sleep(300);
                i++;
            }
            array[j] = array[i];
            setArr([...array]);
        }
        array[i] = pivot;
        setArr([...array]);
        setPivotIdx(i);
        setSortedIdx(prev => new Set([...prev, i]));
        setCompareIdx([-1, -1]);
        await sleep(800);

        await quickSort(array, left, i - 1);
        await quickSort(array, i + 1, right);
    };

    const runSort = async () => {
        setSorting(true);
        setSortedIdx(new Set());
        let tempArr = [...arr];
        await quickSort(tempArr, 0, tempArr.length - 1);
        setSortedIdx(new Set([...Array(arr.length).keys()]));
        setPivotIdx(-1);
        setSorting(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>快速排序实验室 (Quick Sort)</h3>
                    <div className="badge">SORT ALGO // DIVIDE & CONQUER</div>
                </div>

                <div className="blueprint-content">
                    <div style={{ marginBottom: '30px', display: 'flex', gap: '20px' }}>
                        <button className="btn-glow" onClick={runSort} disabled={sorting}>启动快速排序</button>
                        <button className="btn-glow" style={{ borderColor: '#64748b', color: '#64748b' }} onClick={() => { setArr([45, 23, 89, 12, 67, 34, 56, 10]); setSortedIdx(new Set()); }} disabled={sorting}>重置序列</button>
                    </div>

                    <div style={{ 
                        height: '300px', display: 'flex', alignItems: 'flex-end', gap: '15px', 
                        padding: '40px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        {arr.map((v, i) => {
                            const isPivot = pivotIdx === i;
                            const isComparing = compareIdx.includes(i);
                            const isSorted = sortedIdx.has(i);
                            return (
                                <div key={i} style={{ 
                                    flex: 1, 
                                    height: `${(v / 100) * 100}%`, 
                                    background: isPivot ? '#f59e0b' : (isComparing ? '#00e5ff' : (isSorted ? '#10b981' : 'rgba(0, 229, 255, 0.2)')),
                                    border: isPivot ? '2px solid #fff' : '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: '6px 6px 0 0',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
                                    color: '#fff', fontSize: '0.9rem', fontWeight: 'bold',
                                    transition: 'all 0.3s',
                                    paddingBottom: '10px',
                                    boxShadow: isPivot ? '0 0 20px rgba(245, 158, 11, 0.4)' : 'none'
                                }}>
                                    {v}
                                    {isPivot && <span style={{ fontSize: '0.6rem', marginTop: '5px' }}>PIVOT</span>}
                                </div>
                            );
                        })}
                    </div>

                    <div style={{ marginTop: '20px', color: '#64748b', fontSize: '0.85rem' }}>
                        <p>▶ <b style={{color:'#f59e0b'}}>黄色</b>: 当前基准值 (Pivot) | <b style={{color:'#00e5ff'}}>蓝色</b>: 当前比较/交换位置 | <b style={{color:'#10b981'}}>绿色</b>: 已确定位置</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickSortLab;
