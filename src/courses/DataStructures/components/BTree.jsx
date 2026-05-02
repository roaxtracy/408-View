import React, { useState } from 'react';

const BTreeLab = () => {
    // Simplified B-Tree visualization (fixed structure for demo)
    const [tree] = useState({
        keys: [30, 60],
        children: [
            { keys: [10, 20], children: [] },
            { keys: [40, 50], children: [] },
            { keys: [70, 80, 90], children: [] }
        ]
    });

    const renderNode = (node, x, y, width) => {
        const nodeWidth = node.keys.length * 60;
        const childWidth = width / (node.children.length || 1);

        return (
            <g>
                {/* Draw connecting lines to children */}
                {node.children.map((child, i) => {
                    const childX = x - width / 2 + (i + 0.5) * childWidth;
                    return (
                        <line 
                            key={i}
                            x1={x} y1={y + 40} 
                            x2={childX} y2={y + 120} 
                            stroke="rgba(0, 229, 255, 0.3)" strokeWidth="2"
                        />
                    );
                })}

                {/* Draw Node */}
                <g transform={`translate(${x - nodeWidth / 2}, ${y})`}>
                    <rect 
                        width={nodeWidth} height="40" rx="4" 
                        fill="#1e293b" stroke="#00e5ff" strokeWidth="2" 
                    />
                    {node.keys.map((key, i) => (
                        <g key={i} transform={`translate(${i * 60}, 0)`}>
                            {i > 0 && <line x1="0" y1="0" x2="0" y2="40" stroke="rgba(0, 229, 255, 0.3)" />}
                            <text 
                                x="30" y="25" textAnchor="middle" 
                                fill="#fff" fontWeight="bold" fontSize="14"
                            >
                                {key}
                            </text>
                        </g>
                    ))}
                </g>

                {/* Recursive render children */}
                {node.children.map((child, i) => {
                    const childX = x - width / 2 + (i + 0.5) * childWidth;
                    return renderNode(child, childX, y + 120, childWidth);
                })}
            </g>
        );
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>B-Tree 树形查找实验室</h3>
                    <div className="badge">MULTI-WAY SEARCH TREE</div>
                </div>

                <div className="blueprint-content">
                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6' }}>
                            🌟 <b>B-树特点</b>：所有叶节点都在同一层；每个节点包含 <i>m/2</i> 到 <i>m-1</i> 个关键字；关键字按升序排列，将孩子节点划分为多个子区间。常用于磁盘索引（如文件系统、数据库）。
                        </p>
                    </div>

                    <div className="canvas-area" style={{ height: '400px' }}>
                        <svg width="100%" height="100%" viewBox="0 0 800 400">
                            {renderNode(tree, 400, 50, 600)}
                        </svg>
                    </div>

                    <div className="ds-control-panel" style={{ marginTop: '30px' }}>
                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div className="badge" style={{ background: 'rgba(0, 229, 255, 0.1)', color: '#00e5ff' }}>M = 4 (ORDER)</div>
                            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>当前显示的是一棵 4 阶 B-树的静态结构演示。</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BTreeLab;
