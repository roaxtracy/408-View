import React, { useState } from 'react';

const CriticalPathLab = () => {
    // AOE Network: nodes are events, edges are activities
    const nodes = {
        0: { x: 50, y: 150 },
        1: { x: 200, y: 50 },
        2: { x: 200, y: 250 },
        3: { x: 400, y: 50 },
        4: { x: 400, y: 250 },
        5: { x: 550, y: 150 }
    };

    const edges = [
        { u: 0, v: 1, w: 3 },
        { u: 0, v: 2, w: 2 },
        { u: 1, v: 3, w: 2 },
        { u: 1, v: 4, w: 1 },
        { u: 2, v: 4, w: 3 },
        { u: 3, v: 5, w: 3 },
        { u: 4, v: 5, w: 2 }
    ];

    // Pre-calculated critical path for static demo
    // Critical: 0 -> 2 -> 4 -> 5 (Total: 2+3+2 = 7)
    // Actually: 0-1-3-5 is 3+2+3 = 8!
    // So critical is 0 -> 1 -> 3 -> 5
    const criticalEdges = [[0, 1], [1, 3], [3, 5]];

    const [showCritical, setShowCritical] = useState(false);

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>关键路径实验室 (Critical Path - AOE)</h3>
                    <div className="badge">GRAPH ALGO // PROJECT MANAGEMENT</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, height: '400px', padding: '20px' }}>
                        <svg width="100%" height="100%" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                            {/* Edges */}
                            {edges.map((edge, i) => {
                                const isCritical = showCritical && criticalEdges.some(ce => ce[0] === edge.u && ce[1] === edge.v);
                                return (
                                    <g key={i}>
                                        <line 
                                            x1={nodes[edge.u].x} y1={nodes[edge.u].y} 
                                            x2={nodes[edge.v].x} y2={nodes[edge.v].y} 
                                            stroke={isCritical ? '#f43f5e' : 'rgba(0, 229, 255, 0.2)'} 
                                            strokeWidth={isCritical ? 4 : 2}
                                            markerEnd={isCritical ? "url(#arrowhead-critical)" : "url(#arrowhead-ds)"}
                                            style={{ transition: 'all 0.5s' }}
                                        />
                                        <rect 
                                            x={(nodes[edge.u].x + nodes[edge.v].x)/2 - 10} 
                                            y={(nodes[edge.u].y + nodes[edge.v].y)/2 - 10} 
                                            width="20" height="20" rx="4" fill="#0f172a" 
                                        />
                                        <text 
                                            x={(nodes[edge.u].x + nodes[edge.v].x)/2} 
                                            y={(nodes[edge.u].y + nodes[edge.v].y)/2 + 5} 
                                            textAnchor="middle" fill={isCritical ? '#f43f5e' : '#00e5ff'} fontSize="12" fontWeight="bold"
                                        >
                                            {edge.w}
                                        </text>
                                    </g>
                                );
                            })}
                            <defs>
                                <marker id="arrowhead-ds" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(0, 229, 255, 0.5)" />
                                </marker>
                                <marker id="arrowhead-critical" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="#f43f5e" />
                                </marker>
                            </defs>
                            {/* Nodes */}
                            {Object.entries(nodes).map(([id, pos]) => (
                                <g key={id} className="tree-node">
                                    <circle 
                                        cx={pos.x} cy={pos.y} r="22" 
                                        fill="#1e293b" stroke="#475569" strokeWidth="2" 
                                    />
                                    <text x={pos.x} y={pos.y} dy=".35em" textAnchor="middle" fill="#fff" fontWeight="bold">{id}</text>
                                </g>
                            ))}
                        </svg>
                    </div>

                    <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel">
                            <button className="btn-glow" onClick={() => setShowCritical(!showCritical)} style={{ margin: 0, borderColor: showCritical ? '#f43f5e' : '#00e5ff', color: showCritical ? '#f43f5e' : '#00e5ff' }}>
                                {showCritical ? '隐藏关键路径' : '分析关键路径'}
                            </button>
                        </div>

                        <div className="ds-control-panel" style={{ flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>算法概念 // CONCEPTS</h4>
                            <p style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: '1.6' }}>
                                1. <b>AOE网</b>：边表示活动，顶点表示事件。<br/><br/>
                                2. <b>关键路径</b>：从源点到汇点具有最大长度的路径。其上的活动没有时间余量。<br/><br/>
                                3. <b>计算</b>：需计算事件的最早发生时间(ve)和最迟发生时间(vl)。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CriticalPathLab;
