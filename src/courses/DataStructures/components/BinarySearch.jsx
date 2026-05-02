import React, { useState, useRef } from 'react';

const BinarySearchLab = () => {
    const [arr] = useState([12, 23, 34, 45, 56, 67, 78, 89, 90, 95]);
    const [target, setTarget] = useState(67);
    const [low, setLow] = useState(-1);
    const [high, setHigh] = useState(-1);
    const [mid, setMid] = useState(-1);
    const [running, setRunning] = useState(false);
    const [stepMode, setStepMode] = useState(false);
    const [explanation, setExplanation] = useState('准备就绪。折半查找（二分查找）要求序列必须是有序的。');
    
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

    const runSearch = async () => {
        setRunning(true);
        setExplanation('开始查找。初始化：low = 0, high = n-1。');
        
        let l = 0;
        let h = arr.length - 1;
        setLow(l);
        setHigh(h);
        await sleep(1000);

        while (l <= h) {
            let m = Math.floor((l + h) / 2);
            setMid(m);
            setExplanation(`计算中间索引 mid = floor((low + high) / 2) = ${m}。比较 arr[${m}](${arr[m]}) 与目标值 ${target}。`);
            await sleep(1500);

            if (arr[m] === target) {
                setExplanation(`匹配成功！在索引 ${m} 处找到目标值 ${target}。`);
                setRunning(false);
                return;
            } else if (arr[m] < target) {
                setExplanation(`${arr[m]} < ${target}，说明目标值在右侧区间。更新 low = mid + 1 = ${m + 1}。`);
                l = m + 1;
            } else {
                setExplanation(`${arr[m]} > ${target}，说明目标值在左侧区间。更新 high = mid - 1 = ${m - 1}。`);
                h = m - 1;
            }
            setLow(l);
            setHigh(h);
            setMid(-1);
            await sleep(1000);
        }

        setExplanation('查找结束，未在序列中发现目标值。');
        setRunning(false);
        setLow(-1);
        setHigh(-1);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>折半查找实验室 (Binary Search)</h3>
                    <div className="badge">SEARCH ALGO // DIVIDE & CONQUER</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {arr.map((v, i) => {
                                const isMid = mid === i;
                                const inRange = i >= low && i <= high;
                                return (
                                    <div key={i} style={{ 
                                        flex: 1, height: '60px', background: isMid ? '#00e5ff' : (inRange ? 'rgba(0, 229, 255, 0.1)' : '#0f172a'),
                                        border: isMid ? '2px solid #fff' : (inRange ? '1px solid #00e5ff' : '1px solid #1e293b'),
                                        color: isMid ? '#1e293b' : (inRange ? '#fff' : '#334155'),
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 'bold', borderRadius: '4px', transition: 'all 0.4s',
                                        position: 'relative'
                                    }}>
                                        {v}
                                        {low === i && <div style={{ position: 'absolute', bottom: '-25px', color: '#10b981', fontSize: '0.7rem' }}>LOW</div>}
                                        {high === i && <div style={{ position: 'absolute', top: '-25px', color: '#f43f5e', fontSize: '0.7rem' }}>HIGH</div>}
                                        {isMid && <div style={{ position: 'absolute', bottom: '-40px', color: '#00e5ff', fontWeight: 'bold' }}>↑ MID</div>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel">
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>执行控制 // CONTROLS</h4>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                <input 
                                    type="number" 
                                    value={target} 
                                    onChange={(e) => setTarget(parseInt(e.target.value))}
                                    style={{ flex: 1, background: '#0f172a', border: '1px solid #00e5ff', color: '#fff', padding: '8px', borderRadius: '4px' }}
                                />
                                <button className="btn-glow" onClick={runSearch} disabled={running} style={{ margin: 0 }}>查找</button>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                <button className="btn-glow" onClick={() => setStepMode(!stepMode)} style={{ flex: 1, margin: 0, borderColor: stepMode ? '#00e5ff' : '#475569' }}>
                                    {stepMode ? '退出步进' : '开启步进'}
                                </button>
                                <button className="btn-glow" onClick={nextStep} disabled={!running || !stepMode} style={{ flex: 1, margin: 0 }}>下一步</button>
                            </div>
                        </div>

                        <div className="ds-control-panel" style={{ flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>步骤解析 // EXPLANATION</h4>
                            <div style={{ 
                                background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', 
                                borderLeft: '4px solid #00e5ff', height: '100%', color: '#e2e8f0', 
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

export default BinarySearchLab;
