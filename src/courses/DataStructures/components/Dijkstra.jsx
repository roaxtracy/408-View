import React, { useState } from 'react';

const DijkstraLab = () => {
    const [graph] = useState({
        A: { B: 4, C: 2 },
        B: { C: 5, D: 10 },
        C: { D: 3, E: 8 },
        D: { E: 2, F: 6 },
        E: { F: 1 },
        F: {}
    });

    const positions = {
        A: { x: 50, y: 150 },
        B: { x: 200, y: 50 },
        C: { x: 200, y: 250 },
        D: { x: 400, y: 50 },
        E: { x: 400, y: 250 },
        F: { x: 550, y: 150 }
    };

    const initialDistances = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
    const [distances, setDistances] = useState(initialDistances);
    const [visited, setVisited] = useState(new Set());
    const [activeNode, setActiveNode] = useState(null);
    const [running, setRunning] = useState(false);
    const [predecessors, setPredecessors] = useState({});
    const [status, setStatus] = useState('READY');
    const [checkingEdge, setCheckingEdge] = useState(null); // { u, v }
    const [highlightedPath, setHighlightedPath] = useState([]);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const runDijkstra = async () => {
        setRunning(true);
        setHighlightedPath([]);
        let dist = { ...initialDistances };
        let localVisited = new Set();
        let prev = {};
        
        setDistances(dist);
        setVisited(new Set());
        setPredecessors({});

        while (localVisited.size < Object.keys(graph).length) {
            let u = null;
            let minDist = Infinity;
            for (let node in dist) {
                if (!localVisited.has(node) && dist[node] < minDist) {
                    minDist = dist[node];
                    u = node;
                }
            }

            if (u === null) break;
            
            setActiveNode(u);
            setStatus(`SELECT_MIN: NODE_${u} (DIST=${dist[u]})`);
            await sleep(1000);

            for (let v in graph[u]) {
                setCheckingEdge({ u, v });
                const weight = graph[u][v];
                const newDist = dist[u] + weight;
                
                setStatus(`CHECK_EDGE_${u}->${v}: ${dist[u]} + ${weight} vs ${dist[v] === Infinity ? '∞' : dist[v]}`);
                await sleep(800);

                if (newDist < dist[v]) {
                    dist[v] = newDist;
                    prev[v] = u;
                    setDistances({ ...dist });
                    setPredecessors({ ...prev });
                    setStatus(`RELAX_SUCCESS: DIST[${v}] UPDATED TO ${newDist}`);
                    await sleep(600);
                }
            }

            localVisited.add(u);
            setVisited(new Set(localVisited));
            setCheckingEdge(null);
        }
        
        setActiveNode(null);
        setStatus('DIJKSTRA_COMPLETE // CLICK_NODE_TO_BACKTRACK');
        setRunning(false);
    };

    const backtrackPath = (target) => {
        if (running || !visited.has(target)) return;
        const p = [];
        let curr = target;
        while (curr) {
            p.unshift(curr);
            curr = predecessors[curr];
        }
        setHighlightedPath(p);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#00e5ff', borderRadius: '50%', boxShadow: '0 0 10px #00e5ff' }}></div>
                        <h3>Dijkstra 最短路径实验室 (Dijkstra-X)</h3>
                    </div>
                    <div className="badge">GREEDY // RELAXATION ALGO</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, height: '450px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', position: 'relative' }}>
                        <svg width="100%" height="100%" viewBox="0 0 650 350" preserveAspectRatio="xMidYMid meet">
                            {/* Edges */}
                            {Object.entries(graph).map(([u, neighbors]) => (
                                Object.entries(neighbors).map(([v, weight]) => {
                                    const isChecking = checkingEdge?.u === u && checkingEdge?.v === v;
                                    const isShortest = predecessors[v] === u;
                                    const isInHighlight = highlightedPath.includes(u) && highlightedPath.includes(v) && highlightedPath.indexOf(v) === highlightedPath.indexOf(u) + 1;
                                    
                                    return (
                                        <g key={`${u}-${v}`}>
                                            <line 
                                                x1={positions[u].x} y1={positions[u].y} 
                                                x2={positions[v].x} y2={positions[v].y} 
                                                stroke={isInHighlight ? '#f59e0b' : (isChecking ? '#fff' : (isShortest ? '#00e5ff' : 'rgba(255,255,255,0.05)'))} 
                                                strokeWidth={isInHighlight || isChecking ? 4 : 2} 
                                                style={{ transition: 'all 0.3s' }}
                                            />
                                            <rect 
                                                x={(positions[u].x + positions[v].x)/2 - 12} 
                                                y={(positions[u].y + positions[v].y)/2 - 12} 
                                                width="24" height="24" rx="4" fill="#0f172a" stroke="rgba(0,229,255,0.2)"
                                            />
                                            <text x={(positions[u].x + positions[v].x)/2} y={(positions[u].y + positions[v].y)/2 + 5} textAnchor="middle" fill="#00e5ff" fontSize="12" fontWeight="bold">{weight}</text>
                                        </g>
                                    );
                                })
                            ))}
                            
                            {/* Nodes */}
                            {Object.entries(positions).map(([id, pos]) => {
                                const isActive = activeNode === id;
                                const isVisited = visited.has(id);
                                const isTarget = highlightedPath[highlightedPath.length - 1] === id;
                                
                                return (
                                    <g key={id} className="tree-node" onClick={() => backtrackPath(id)} style={{ cursor: 'pointer' }}>
                                        <circle 
                                            cx={pos.x} cy={pos.y} r="28" 
                                            fill={isActive ? "#00e5ff" : (isVisited ? "rgba(0,229,255,0.1)" : "#1e293b")} 
                                            stroke={isTarget ? "#f59e0b" : (isActive ? "#fff" : "#00e5ff33")} 
                                            strokeWidth="3" 
                                            style={{ transition: 'all 0.4s', filter: isTarget ? 'drop-shadow(0 0 10px #f59e0b)' : 'none' }}
                                        />
                                        <text x={pos.x} y={pos.y} dy=".35em" textAnchor="middle" fill={isActive ? "#1e293b" : "#fff"} fontWeight="bold" fontSize="16">{id}</text>
                                        
                                        {/* Distance Tag */}
                                        <g transform={`translate(${pos.x}, ${pos.y + 42})`}>
                                            <text textAnchor="middle" dy=".35em" fill="#64748b" fontSize="10" fontWeight="bold">
                                                {distances[id] === Infinity ? '∞' : `D:${distances[id]}`}
                                            </text>
                                        </g>
                                    </g>
                                );
                            })}
                        </svg>
                        
                        {/* Status Overlay */}
                        <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(15, 23, 42, 0.9)', padding: '10px 20px', borderRadius: '8px', border: '1px solid rgba(0, 229, 255, 0.2)', fontFamily: 'monospace', fontSize: '0.8rem', color: '#00e5ff' }}>
                            <span style={{ color: '#64748b' }}>ALGO_STATUS:</span> {status}
                        </div>
                    </div>

                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '20px' }}>
                            <button className="btn-glow" onClick={runDijkstra} disabled={running} style={{ margin: 0, width: '100%' }}>启动最短路径分析</button>
                            <button className="btn-glow" 
                                onClick={() => { 
                                    setDistances(initialDistances);
                                    setVisited(new Set());
                                    setPredecessors({});
                                    setHighlightedPath([]);
                                    setStatus('READY');
                                }} 
                                disabled={running} 
                                style={{ marginTop: '10px', borderColor: '#475569', color: '#64748b', width: '100%' }}
                            >
                                重置算法
                            </button>
                        </div>
                        
                        {/* Distance Table Monitor */}
                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>距离表监测 // DIST_TABLE</h4>
                            <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', overflow: 'hidden' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', color: '#94a3b8', fontSize: '0.85rem' }}>
                                    <thead style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <tr>
                                            <th style={{ padding: '10px', textAlign: 'left' }}>NODE</th>
                                            <th style={{ padding: '10px', textAlign: 'left' }}>DIST</th>
                                            <th style={{ padding: '10px', textAlign: 'left' }}>PREV</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Object.keys(graph).map(node => (
                                            <tr key={node} style={{ 
                                                borderBottom: '1px solid rgba(255,255,255,0.02)',
                                                background: activeNode === node ? 'rgba(0, 229, 255, 0.05)' : 'transparent',
                                                transition: 'all 0.3s'
                                            }}>
                                                <td style={{ padding: '10px', fontWeight: 'bold', color: visited.has(node) ? '#10b981' : '#fff' }}>{node}</td>
                                                <td style={{ padding: '10px', color: distances[node] !== Infinity ? '#00e5ff' : '#475569' }}>
                                                    {distances[node] === Infinity ? '∞' : distances[node]}
                                                </td>
                                                <td style={{ padding: '10px' }}>{predecessors[node] || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            
                            <div style={{ marginTop: '20px', fontSize: '0.75rem', color: '#64748b', fontStyle: 'italic' }}>
                                * 绿色表示已确定最短路径的节点<br/>
                                * 点击节点可在完成分析后查看回溯路径
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DijkstraLab;

