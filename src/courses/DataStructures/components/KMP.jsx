import React, { useState } from 'react';

const KMPLab = () => {
    const [text, setText] = useState("ABABDABACDABABCABAB");
    const [pattern, setPattern] = useState("ABABCABAB");
    const [next, setNext] = useState([]);
    const [i, setI] = useState(0);
    const [j, setJ] = useState(0);
    const [running, setRunning] = useState(false);
    const [result, setResult] = useState(null);

    const computeNext = (p) => {
        let m = p.length;
        let nxt = new Array(m).fill(0);
        let len = 0;
        let k = 1;
        while (k < m) {
            if (p[k] === p[len]) {
                len++;
                nxt[k] = len;
                k++;
            } else {
                if (len !== 0) len = nxt[len - 1];
                else {
                    nxt[k] = 0;
                    k++;
                }
            }
        }
        return nxt;
    };

    const runKMP = async () => {
        setRunning(true);
        setResult(null);
        const nxt = computeNext(pattern);
        setNext(nxt);
        
        let ti = 0;
        let pi = 0;
        while (ti < text.length) {
            setI(ti);
            setJ(pi);
            await new Promise(r => setTimeout(r, 400));

            if (pattern[pi] === text[ti]) {
                ti++;
                pi++;
            }
            if (pi === pattern.length) {
                setResult(`匹配成功！起始位置索引: ${ti - pi}`);
                setRunning(false);
                return;
            } else if (ti < text.length && pattern[pi] !== text[ti]) {
                if (pi !== 0) pi = nxt[pi - 1];
                else ti = ti + 1;
            }
        }
        setResult("未找到匹配串");
        setRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>KMP 字符串匹配算法</h3>
                    <div className="badge">STRING MATCHING</div>
                </div>

                <div className="blueprint-content">
                    <div className="input-group" style={{ marginBottom: '30px', display: 'flex', gap: '15px' }}>
                        <div style={{ flex: 1 }}>
                            <label>文本串 (Text)</label>
                            <input type="text" value={text} onChange={e => setText(e.target.value.toUpperCase())} className="ds-input" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label>模式串 (Pattern)</label>
                            <input type="text" value={pattern} onChange={e => setPattern(e.target.value.toUpperCase())} className="ds-input" />
                        </div>
                        <button className="btn-glow" onClick={runKMP} disabled={running}>执行匹配</button>
                    </div>

                    <div className="kmp-visualizer">
                        {/* Text String */}
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                            {text.split('').map((char, idx) => (
                                <div key={idx} className={`char-box ${i === idx ? 'active' : ''}`}>
                                    {char}
                                    <div className="index-label">{idx}</div>
                                </div>
                            ))}
                        </div>

                        {/* Pattern String */}
                        <div style={{ display: 'flex', gap: '4px', marginLeft: `${i * 34 - j * 34}px`, transition: 'all 0.3s' }}>
                            {pattern.split('').map((char, idx) => (
                                <div key={idx} className={`char-box pattern ${j === idx ? 'active' : ''}`}>
                                    {char}
                                    <div className="index-label" style={{bottom:'-20px', top:'auto'}}>{next[idx]}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {result && (
                        <div className="result-alert animate-pop-in" style={{marginTop:'40px'}}>
                            {result}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default KMPLab;
