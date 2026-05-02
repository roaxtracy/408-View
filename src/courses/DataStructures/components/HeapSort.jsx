import React, { useState, useRef, useEffect } from 'react';

const HeapSortLab = () => {
    const [arr, setArr] = useState([45, 23, 89, 12, 67, 34, 56]);
    const [running, setRunning] = useState(false);
    const [stepMode, setStepMode] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [explanation, setExplanation] = useState('准备就绪。堆排序分为“建堆”和“排序”两个阶段。');
    const [highlightIdx, setHighlightIdx] = useState([]);
    const [sortedIdx, setSortedIdx] = useState(new Set());
    const [phase, setPhase] = useState('READY'); // READY, BUILDING, SORTING

    const stepRef = useRef(null);
    const resolveStep = useRef(null);

    const sleep = (ms) => new Promise(r => {
        if (stepMode) {
            resolveStep.current = r;
        } else {
            setTimeout(r, ms);
        }
    });

    const nextStep = () => {
        if (resolveStep.current) {
            resolveStep.current();
            resolveStep.current = null;
        }
    };

    const swap = (a, i, j) => {
        const temp = a[i];
        a[i] = a[j];
        a[j] = temp;
        setArr([...a]);
    };

    const heapify = async (a, n, i) => {
        let largest = i;
        let l = 2 * i + 1;
        let r = 2 * i + 2;

        setHighlightIdx([i, l, r].filter(idx => idx < n));
        setExplanation(`正在检查节点 ${i} 及其子节点 ${l} 和 ${r}。确认最大值...`);
        await sleep(1000);

        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;

        if (largest !== i) {
            setExplanation(`发现子节点 ${largest} 的值 ${a[largest]} 更大，执行交换。`);
            swap(a, i, largest);
            await sleep(800);
            await heapify(a, n, largest);
        } else {
            setExplanation(`节点 ${i} 满足大顶堆性质，无需调整。`);
            await sleep(500);
        }
    };

    const runHeapSort = async () => {
        setRunning(true);
        setSortedIdx(new Set());
        let a = [...arr];
        let n = a.length;

        // Phase 1: Build Heap
        setPhase('BUILDING');
        setExplanation('第一阶段：从最后一个非叶子节点开始，构建大顶堆。');
        await sleep(1000);
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            await heapify(a, n, i);
        }

        // Phase 2: Sort
        setPhase('SORTING');
        setExplanation('第二阶段：将堆顶元素（最大值）与末尾交换，并重新调整堆。');
        await sleep(1000);
        for (let i = n - 1; i > 0; i--) {
            setExplanation(`将堆顶 ${a[0]} 与末尾 ${a[i]} 交换。`);
            swap(a, 0, i);
            setSortedIdx(prev => new Set([...prev, i]));
            await sleep(1000);
            await heapify(a, i, 0);
        }
        setSortedIdx(prev => new Set([...prev, 0]));
        setExplanation('排序完成！堆排序是不稳定的，但空间复杂度为 O(1)。');
        setRunning(false);
        setPhase('READY');
        setHighlightIdx([]);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>堆排序实验室 (Heap Sort)</h3>
                    <div className="badge">SORT ALGO // O(N LOG N) // IN-PLACE</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                        {/* Array View */}
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '40px' }}>
                            {arr.map((v, i) => (
                                <div key={i} style={{ 
                                    flex: 1, height: '50px', background: highlightIdx.includes(i) ? '#f59e0b' : (sortedIdx.has(i) ? '#10b981' : 'rgba(0, 229, 255, 0.1)'),
                                    border: highlightIdx.includes(i) ? '2px solid #fff' : '1px solid #1e293b',
                                    borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff', transition: 'all 0.3s'
                                }}>
                                    {v}
                                </div>
                            ))}
                        </div>

                        {/* Tree View (Conceptual) */}
                        <div style={{ flex: 1, position: 'relative', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', overflow: 'hidden' }}>
                            <svg width="100%" height="100%" viewBox="0 0 600 300">
                                {arr.map((v, i) => {
                                    const level = Math.floor(Math.log2(i + 1));
                                    const posInLevel = i - (Math.pow(2, level) - 1);
                                    const nodesInLevel = Math.pow(2, level);
                                    const x = (posInLevel + 0.5) * (600 / nodesInLevel);
                                    const y = (level + 1) * 60;

                                    const parentIdx = Math.floor((i - 1) / 2);
                                    let px, py;
                                    if (i > 0) {
                                        const pLevel = Math.floor(Math.log2(parentIdx + 1));
                                        const pPos = parentIdx - (Math.pow(2, pLevel) - 1);
                                        px = (pPos + 0.5) * (600 / Math.pow(2, pLevel));
                                        py = (pLevel + 1) * 60;
                                    }

                                    return (
                                        <g key={i}>
                                            {i > 0 && <line x1={px} y1={py} x2={x} y2={y} stroke="rgba(0,229,255,0.2)" />}
                                            <circle cx={x} cy={y} r="18" fill={highlightIdx.includes(i) ? '#f59e0b' : (sortedIdx.has(i) ? '#10b981' : '#1e293b')} stroke="#00e5ff" strokeWidth="2" style={{ transition: 'all 0.3s' }} />
                                            <text x={x} y={y} dy=".35em" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{v}</text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>
                    </div>

                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel">
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>执行控制 // CONTROLS</h4>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                <button className="btn-glow" onClick={runHeapSort} disabled={running} style={{ flex: 1, margin: 0 }}>自动演示</button>
                                <button className="btn-glow" onClick={() => { setStepMode(!stepMode); if (running) nextStep(); }} style={{ flex: 1, margin: 0, borderColor: stepMode ? '#00e5ff' : '#475569' }}>
                                    {stepMode ? '退出步进' : '开启步进'}
                                </button>
                            </div>
                            <button className="btn-glow" onClick={nextStep} disabled={!running || !stepMode} style={{ width: '100%', margin: 0, background: 'rgba(0, 229, 255, 0.1)' }}>下一步 (Next Step)</button>
                        </div>

                        <div className="ds-control-panel" style={{ flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>算法解析 // EXPLANATION</h4>
                            <div style={{ 
                                background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', 
                                borderLeft: '4px solid #00e5ff', height: '100%', color: '#e2e8f0', 
                                fontSize: '0.9rem', lineHeight: '1.6', fontFamily: 'system-ui'
                            }}>
                                <span style={{ color: '#00e5ff', fontWeight: 'bold' }}>{phase}:</span><br/>
                                {explanation}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeapSortLab;
