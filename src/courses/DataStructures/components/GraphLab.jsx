import React, { useState } from 'react';

const GraphLab = () => {
    // Basic Adjacency List for a fixed graph
    const [graph] = useState({
        0: [1, 2],
        1: [0, 3, 4],
        2: [0, 5],
        3: [1],
        4: [1, 5],
        5: [2, 4]
    });

    const nodePositions = {
        0: { x: 300, y: 50 },
        1: { x: 150, y: 150 },
        2: { x: 450, y: 150 },
        3: { x: 50, y: 250 },
        4: { x: 250, y: 250 },
        5: { x: 450, y: 250 }
    };

    const [visited, setVisited] = useState(new Set());
    const [activeNode, setActiveNode] = useState(null);
    const [traversing, setTraversing] = useState(false);
    const [log, setLog] = useState([]);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const addLog = (msg) => setLog(prev => [...prev.slice(-4), msg]);

    const bfs = async (startNode) => {
        setTraversing(true);
        setVisited(new Set());
        let queue = [startNode];
        let localVisited = new Set();
        localVisited.add(startNode);
        
        addLog(`BFS 开始于节点 ${startNode}`);

        while (queue.length > 0) {
            let node = queue.shift();
            setActiveNode(node);
            setVisited(new Set(localVisited));
            addLog(`访问节点 ${node}`);
            await sleep(800);

            for (let neighbor of graph[node]) {
                if (!localVisited.has(neighbor)) {
                    localVisited.add(neighbor);
                    queue.push(neighbor);
                    addLog(`将邻接点 ${neighbor} 加入队列`);
                }
            }
        }
        setActiveNode(null);
        setTraversing(false);
        addLog("BFS 遍历结束");
    };

    const dfs = async (node, localVisited = new Set()) => {
        setTraversing(true);
        setActiveNode(node);
        localVisited.add(node);
        setVisited(new Set(localVisited));
        addLog(`DFS 访问节点 ${node}`);
        await sleep(800);

        for (let neighbor of graph[node]) {
            if (!localVisited.has(neighbor)) {
                await dfs(neighbor, localVisited);
                setActiveNode(node); // backtrack
                await sleep(400);
            }
        }
    };

    const handleDfsStart = async () => {
        setVisited(new Set());
        setLog([]);
        await dfs(0);
        setActiveNode(null);
        setTraversing(false);
        addLog("DFS 遍历结束");
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>图遍历实验室 (BFS/DFS)</h3>
                    <div className="badge">GRAPH TRAVERSAL</div>
                </div>

                <div className="blueprint-content">
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                        <button className="btn-glow" style={{ marginTop: 0, flex: 1 }} onClick={() => bfs(0)} disabled={traversing}>广度优先 (BFS)</button>
                        <button className="btn-glow" style={{ marginTop: 0, flex: 1, borderColor: '#a855f7', color: '#a855f7' }} onClick={handleDfsStart} disabled={traversing}>深度优先 (DFS)</button>
                        <button className="btn-glow" style={{ marginTop: 0, flex: 1, borderColor: '#64748b', color: '#64748b' }} onClick={() => { setVisited(new Set()); setLog([]); setActiveNode(null); }} disabled={traversing}>重置状态</button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '30px' }}>
                        <div className="canvas-area" style={{ height: '400px', padding: '40px' }}>
                            <svg width="100%" height="100%" viewBox="0 0 600 350">
                                <defs>
                                    <filter id="nodeGlow">
                                        <feGaussianBlur stdDeviation="2" result="blur" />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>
                                {/* Draw Edges */}
                                {Object.entries(graph).map(([node, neighbors]) => (
                                    neighbors.map(neighbor => {
                                        if (node < neighbor) {
                                            return (
                                                <line 
                                                    key={`${node}-${neighbor}`}
                                                    x1={nodePositions[node].x} y1={nodePositions[node].y}
                                                    x2={nodePositions[neighbor].x} y2={nodePositions[neighbor].y}
                                                    stroke="rgba(0, 229, 255, 0.2)" strokeWidth="3"
                                                />
                                            );
                                        }
                                        return null;
                                    })
                                ))}
                                {/* Draw Nodes */}
                                {Object.entries(nodePositions).map(([node, pos]) => {
                                    const isVisited = visited.has(parseInt(node));
                                    const isActive = activeNode === parseInt(node);
                                    return (
                                        <g key={node} className="tree-node">
                                            <circle 
                                                cx={pos.x} cy={pos.y} r="30"
                                                fill={isActive ? '#00e5ff' : (isVisited ? 'rgba(0, 229, 255, 0.1)' : '#1e293b')}
                                                stroke={isActive ? '#fff' : '#00e5ff'}
                                                strokeWidth="3"
                                                filter={isActive ? 'url(#nodeGlow)' : 'none'}
                                                style={{ transition: 'all 0.4s' }}
                                            />
                                            <text 
                                                x={pos.x} y={pos.y} textAnchor="middle" dy=".3em"
                                                fill={isActive ? '#0f172a' : '#fff'}
                                                fontWeight="bold" fontSize="18"
                                            >
                                                {node}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="ds-control-panel" style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '8px' }}>
                            <h4 style={{ color: '#475569', marginBottom: '15px' }}>实时遍历日志</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {log.map((l, i) => (
                                    <div key={i} className="log-entry" style={{ opacity: 1 - i * 0.15, fontSize: '0.85rem' }}>{l}</div>
                                ))}
                                {log.length === 0 && <div style={{ color: '#334155', fontStyle: 'italic' }}>等待算法启动...</div>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GraphLab;

