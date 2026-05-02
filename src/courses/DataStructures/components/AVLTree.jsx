import React, { useState } from 'react';

const AVLTreeLab = () => {
    const [tree, setTree] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [log, setLog] = useState([]);

    const addLog = (msg) => setLog(prev => [msg, ...prev].slice(0, 5));

    const getHeight = (node) => (node ? node.height : 0);
    const getBalance = (node) => (node ? getHeight(node.left) - getHeight(node.right) : 0);

    const rightRotate = (y) => {
        addLog(`[旋转] 对节点 ${y.value} 执行右旋`);
        let x = y.left;
        let T2 = x.right;
        x.right = y;
        y.left = T2;
        y.height = Math.max(getHeight(y.left), getHeight(y.right)) + 1;
        x.height = Math.max(getHeight(x.left), getHeight(x.right)) + 1;
        return x;
    };

    const leftRotate = (x) => {
        addLog(`[旋转] 对节点 ${x.value} 执行左旋`);
        let y = x.right;
        let T2 = y.left;
        y.left = x;
        x.right = T2;
        x.height = Math.max(getHeight(x.left), getHeight(x.right)) + 1;
        y.height = Math.max(getHeight(y.left), getHeight(y.right)) + 1;
        return y;
    };

    const insert = (node, val) => {
        if (!node) return { value: val, left: null, right: null, height: 1 };

        if (val < node.value) node.left = insert(node.left, val);
        else if (val > node.value) node.right = insert(node.right, val);
        else return node;

        node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
        let balance = getBalance(node);

        // LL Case
        if (balance > 1 && val < node.left.value) return rightRotate(node);
        // RR Case
        if (balance < -1 && val > node.right.value) return leftRotate(node);
        // LR Case
        if (balance > 1 && val > node.left.value) {
            node.left = leftRotate(node.left);
            return rightRotate(node);
        }
        // RL Case
        if (balance < -1 && val < node.right.value) {
            node.right = rightRotate(node.right);
            return leftRotate(node);
        }

        return node;
    };

    const handleInsert = () => {
        const val = parseInt(inputValue);
        if (isNaN(val)) return;
        addLog(`插入数值 ${val}...`);
        setTree(prev => insert(prev ? { ...prev } : null, val));
        setInputValue('');
    };

    const handleDemo = async () => {
        const demoValues = [50, 30, 70, 20, 40, 60, 80];
        for (const v of demoValues) {
            setInputValue(v.toString());
            await new Promise(r => setTimeout(r, 1000));
            addLog(`演示: 插入数值 ${v}...`);
            setTree(prev => insert(prev ? { ...prev } : null, v));
            setInputValue('');
        }
    };

    const renderTree = (node, x, y, spacing) => {
        if (!node) return null;
        return (
            <g className="tree-node animate-pop-in">
                {node.left && (
                    <line x1={x} y1={y} x2={x - spacing} y2={y + 80} stroke="rgba(0, 229, 255, 0.4)" strokeWidth="3" />
                )}
                {node.right && (
                    <line x1={x} y1={y} x2={x + spacing} y2={y + 80} stroke="rgba(0, 229, 255, 0.4)" strokeWidth="3" />
                )}
                <circle cx={x} cy={y} r="35" fill="#1e293b" stroke="#00e5ff" strokeWidth="4" className="pulse-slow" style={{ filter: 'drop-shadow(0 0 10px rgba(0,229,255,0.3))' }} />
                <text x={x} y={y} dy=".35em" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="bold">{node.value}</text>
                <g style={{ transform: `translate(${x + 25}px, ${y - 25}px)` }}>
                    <rect x="-10" y="-10" width="20" height="20" rx="4" fill="rgba(0, 229, 255, 0.1)" stroke="rgba(0, 229, 255, 0.3)" />
                    <text textAnchor="middle" fill="#00e5ff" fontSize="10" fontWeight="bold">{node.height}</text>
                </g>
                {renderTree(node.left, x - spacing, y + 80, spacing / 1.8)}
                {renderTree(node.right, x + spacing, y + 80, spacing / 1.8)}
            </g>
        );
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>AVL 平衡二叉树实验室</h3>
                    <div className="badge">SELF-BALANCING ALGO</div>
                </div>
                
                <div className="blueprint-content" style={{ display: 'flex', gap: '30px', minHeight: '650px' }}>
                    <div className="canvas-area" style={{ flex: 1, height: '600px', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(0,229,255,0.1)', borderRadius: '12px' }}>
                        <svg width="100%" height="100%" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
                            <defs>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                            {renderTree(tree, 500, 80, 250)}
                        </svg>
                    </div>
                    
                    <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel" style={{ display: 'block' }}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', color: '#64748b', fontSize: '0.8rem', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>节点数值 (Input Data)</label>
                                <input 
                                    type="number" 
                                    value={inputValue} 
                                    onChange={e => setInputValue(e.target.value)} 
                                    placeholder="输入数值..." 
                                    style={{ 
                                        width: '100%', padding: '12px', background: '#020617', border: '1px solid rgba(0,229,255,0.3)', 
                                        borderRadius: '4px', color: '#fff', fontSize: '1.1rem', outline: 'none' 
                                    }}
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <button className="btn-glow" onClick={handleInsert} style={{ margin: 0 }}>插入节点</button>
                                <button className="btn-glow" onClick={handleDemo} style={{ margin: 0, borderColor: '#f59e0b', color: '#f59e0b' }}>演示模式 (DEMO)</button>
                                <button className="btn-glow" onClick={() => { setTree(null); addLog('树已清空'); }} style={{ margin: 0, borderColor: '#ef4444', color: '#ef4444' }}>清空树</button>
                            </div>
                        </div>
                        
                        <div className="status-log" style={{ flex: 1, background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '12px', letterSpacing: '1px' }}>实时状态追踪 // LOGS</h4>
                            {log.map((item, i) => (
                                <div key={i} className="log-entry" style={{ fontSize: '0.8rem', opacity: 1 - i * 0.15 }}>{item}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AVLTreeLab;
