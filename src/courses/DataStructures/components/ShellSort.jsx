import React, { useState, useRef } from 'react';

const ShellSortLab = () => {
    const [arr, setArr] = useState([45, 23, 89, 12, 67, 34, 56, 10, 78, 32]);
    const [running, setRunning] = useState(false);
    const [stepMode, setStepMode] = useState(false);
    const [explanation, setExplanation] = useState('准备就绪。希尔排序是插入排序的改进版，通过引入“增量”来实现跳跃式比较。');
    const [highlightIdx, setHighlightIdx] = useState([]);
    const [gap, setGap] = useState(0);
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

    const runShellSort = async () => {
        setRunning(true);
        let a = [...arr];
        let n = a.length;

        for (let g = Math.floor(n / 2); g > 0; g = Math.floor(g / 2)) {
            setGap(g);
            setExplanation(`当前增量 gap = ${g}。我们将对距离为 ${g} 的子序列分别进行插入排序。`);
            await sleep(1500);

            for (let i = g; i < n; i++) {
                let temp = a[i];
                let j = i;
                setHighlightIdx([i]);
                setExplanation(`取出待插入元素 a[${i}] = ${temp}。`);
                await sleep(800);

                while (j >= g && a[j - g] > temp) {
                    setHighlightIdx([j, j - g]);
                    setExplanation(`比较 a[${j - g}](${a[j - g]}) 与 ${temp}。因为 ${a[j - g]} 更大，将其后移。`);
                    a[j] = a[j - g];
                    setArr([...a]);
                    await sleep(1000);
                    j -= g;
                }
                a[j] = temp;
                setArr([...a]);
                setHighlightIdx([j]);
                setExplanation(`将 ${temp} 插入到位置 ${j}。`);
                await sleep(800);
            }
        }

        setExplanation('排序完成！希尔排序是不稳定的，但其平均时间复杂度优于 O(n²)。');
        setRunning(false);
        setHighlightIdx([]);
        setGap(0);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>希尔排序实验室 (Shell Sort)</h3>
                    <div className="badge">DIMINISHING INCREMENT SORT</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', height: '200px' }}>
                            {arr.map((v, i) => {
                                const isHighlighted = highlightIdx.includes(i);
                                return (
                                    <div key={i} style={{ 
                                        flex: 1, height: `${(v / 100) * 100}%`, 
                                        background: isHighlighted ? '#f59e0b' : 'rgba(0, 229, 255, 0.1)',
                                        border: isHighlighted ? '2px solid #fff' : '1px solid #1e293b',
                                        borderRadius: '4px 4px 0 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                                        color: '#fff', fontWeight: 'bold', fontSize: '0.8rem', transition: 'all 0.3s', paddingBottom: '5px'
                                    }}>
                                        {v}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Visualization of Gaps */}
                        <div style={{ padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                            <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '10px' }}>子序列分组视图 (GAP = {gap})</div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {arr.map((_, i) => (
                                    <div key={i} style={{ 
                                        flex: 1, height: '10px', 
                                        background: gap > 0 ? `hsl(${(i % gap) * (360 / gap)}, 70%, 50%)` : '#1e293b',
                                        borderRadius: '2px', opacity: gap > 0 ? 0.6 : 0.2
                                    }} />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel">
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>执行控制 // CONTROLS</h4>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                <button className="btn-glow" onClick={runShellSort} disabled={running} style={{ flex: 1, margin: 0 }}>自动演示</button>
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
                                borderLeft: '4px solid #f59e0b', height: '100%', color: '#e2e8f0', 
                                fontSize: '0.9rem', lineHeight: '1.6'
                            }}>
                                {explanation}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShellSortLab;
