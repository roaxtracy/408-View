import React, { useState, useEffect } from 'react';

const TopoSortLab = () => {
    // Initial Directed Acyclic Graph (DAG)
    const [graph, setGraph] = useState({
        0: [1, 2],
        1: [3],
        2: [3, 4],
        3: [5],
        4: [5],
        5: []
    });

    const positions = {
        0: { x: 50, y: 150 },
        1: { x: 200, y: 70 },
        2: { x: 200, y: 230 },
        3: { x: 350, y: 70 },
        4: { x: 350, y: 230 },
        5: { x: 500, y: 150 }
    };

    const initialInDegrees = { 0: 0, 1: 1, 2: 1, 3: 2, 4: 1, 5: 2 };
    const [inDegrees, setInDegrees] = useState(initialInDegrees);
    const [sortedList, setSortedList] = useState([]);
    const [activeNode, setActiveNode] = useState(null);
    const [running, setRunning] = useState(false);
    const [queue, setQueue] = useState([]); // Visual queue
    const [status, setStatus] = useState('READY_FOR_SORT');
    const [lastChangedNode, setLastChangedNode] = useState(null);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const runTopoSort = async () => {
        setRunning(true);
        setSortedList([]);
        setQueue([]);
        let degrees = { ...initialInDegrees };
        setInDegrees(degrees);
        
        setStatus('INITIALIZING_IN_DEGREES...');
        await sleep(800);

        let q = [];
        for (let node in degrees) {
            if (degrees[node] === 0) {
                q.push(parseInt(node));
                setQueue(prev => [...prev, parseInt(node)]);
                setStatus(`FOUND_ZERO_INDEGREE: NODE_${node} // ENQUEUE`);
                await sleep(500);
            }
        }

        while (q.length > 0) {
            let u = q.shift();
            setQueue(prev => prev.slice(1));
            setActiveNode(u);
            setStatus(`DEQUEUE: NODE_${u} // REMOVING_FROM_NETWORK`);
            await sleep(1000);

            setSortedList(prev => [...prev, u]);
            
            for (let v of graph[u]) {
                setLastChangedNode(v);
                degrees[v]--;
                setInDegrees({ ...degrees });
                setStatus(`RELAX_EDGE_${u}->${v}: INDEGREE[${v}] -> ${degrees[v]}`);
                await sleep(600);
                
                if (degrees[v] === 0) {
                    q.push(v);
                    setQueue(prev => [...prev, v]);
                    setStatus(`NODE_${v}_REACHED_ZERO_INDEGREE // ENQUEUE`);
                    await sleep(400);
                }
                setLastChangedNode(null);
            }
            
            setActiveNode(null);
        }
        
        setStatus('TOPOLOGICAL_SORT_COMPLETE');
        setRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px #10b981' }}></div>
                        <h3>拓扑排序实验室 (Topo-Spatia)</h3>
                    </div>
                    <div className="badge">DAG // AOV NETWORK ALGO</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, height: '400px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', position: 'relative' }}>
                        <svg width="100%" height="100%" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                            <defs>
                                <marker id="arrowhead-topo" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(0, 229, 255, 0.4)" />
                                </marker>
                            </defs>
                            
                            {/* Edges */}
                            {Object.entries(graph).map(([u, neighbors]) => (
                                neighbors.map(v => {
                                    const isActiveEdge = activeNode === parseInt(u);
                                    return (
                                        <line 
                                            key={`${u}-${v}`}
                                            x1={positions[u].x} y1={positions[u].y} 
                                            x2={positions[v].x} y2={positions[v].y} 
                                            stroke={isActiveEdge ? '#00e5ff' : 'rgba(0, 229, 255, 0.15)'} 
                                            strokeWidth={isActiveEdge ? '3' : '2'}
                                            markerEnd="url(#arrowhead-topo)"
                                            style={{ transition: 'all 0.4s' }}
                                        />
                                    );
                                })
                            ))}
                            
                            {/* Nodes */}
                            {Object.entries(positions).map(([id, pos]) => {
                                const nid = parseInt(id);
                                const isActive = activeNode === nid;
                                const isDone = sortedList.includes(nid);
                                const isChanging = lastChangedNode === nid;
                                const deg = inDegrees[id];
                                
                                return (
                                    <g key={id} className="tree-node">
                                        <circle 
                                            cx={pos.x} cy={pos.y} r="25" 
                                            fill={isActive ? '#00e5ff' : (isDone ? 'rgba(16, 185, 129, 0.1)' : '#1e293b')} 
                                            stroke={isActive ? '#fff' : (deg === 0 && !isDone ? '#00e5ff' : '#334155')} 
                                            strokeWidth="3" 
                                            style={{ transition: 'all 0.4s', filter: isActive ? 'drop-shadow(0 0 10px #00e5ff)' : 'none' }}
                                        />
                                        <text x={pos.x} y={pos.y} dy=".35em" textAnchor="middle" fill={isActive ? '#1e293b' : '#fff'} fontWeight="bold">{id}</text>
                                        
                                        {/* In-Degree Badge */}
                                        {!isDone && (
                                            <g transform={`translate(${pos.x + 20}, ${pos.y - 20})`}>
                                                <circle r="12" fill={isChanging ? '#f59e0b' : '#0f172a'} stroke={deg === 0 ? '#00e5ff' : '#475569'} strokeWidth="1" style={{ transition: 'all 0.3s' }} />
                                                <text textAnchor="middle" dy=".35em" fill={deg === 0 ? '#00e5ff' : '#fff'} fontSize="10" fontWeight="bold">{deg}</text>
                                            </g>
                                        )}
                                    </g>
                                );
                            })}
                        </svg>
                        
                        {/* Status Overlay */}
                        <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(15, 23, 42, 0.9)', padding: '8px 15px', borderRadius: '6px', border: '1px solid rgba(0, 229, 255, 0.2)', fontFamily: 'monospace', fontSize: '0.75rem', color: '#00e5ff' }}>
                            <span style={{ color: '#64748b' }}>LOG:</span> {status}
                        </div>
                    </div>

                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '20px' }}>
                            <button className="btn-glow" onClick={runTopoSort} disabled={running} style={{ margin: 0, width: '100%' }}>
                                {running ? '排序中...' : '启动拓扑排序'}
                            </button>
                            <button className="btn-glow" 
                                onClick={() => { setSortedList([]); setInDegrees(initialInDegrees); setQueue([]); setStatus('READY_FOR_SORT'); }} 
                                disabled={running} 
                                style={{ marginTop: '10px', borderColor: '#475569', color: '#64748b', width: '100%' }}
                            >
                                重置网络
                            </button>
                        </div>

                        {/* Queue Monitor */}
                        <div className="ds-control-panel glass-card" style={{ padding: '20px', flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>零入度队列 // ZERO_IN_DEGREE_QUEUE</h4>
                            <div style={{ height: '80px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '15px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                {queue.map((node, i) => (
                                    <div key={i} style={{ 
                                        width: '40px', height: '40px', borderRadius: '4px', background: '#00e5ff22', 
                                        border: '1px solid #00e5ff', color: '#00e5ff', display: 'flex', 
                                        alignItems: 'center', justifyContent: 'center', fontWeight: 'bold',
                                        animation: 'slideInTopo 0.3s ease'
                                    }}>
                                        {node}
                                    </div>
                                ))}
                                {queue.length === 0 && <span style={{ color: '#1e293b', fontSize: '0.8rem' }}>EMPTY</span>}
                            </div>

                            <h4 style={{ color: '#475569', fontSize: '0.7rem', margin: '25px 0 15px', letterSpacing: '1px' }}>最终序列 // OUTPUT_SEQUENCE</h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {sortedList.map((node, i) => (
                                    <div key={i} style={{ 
                                        width: '35px', height: '35px', borderRadius: '4px', background: '#10b981', 
                                        color: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                        fontWeight: 'bold', animation: 'slideInTopo 0.3s ease'
                                    }}>
                                        {node}
                                    </div>
                                ))}
                                {sortedList.length === 0 && <span style={{ color: '#1e293b', fontSize: '0.8rem' }}>WAITING...</span>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes slideInTopo {
                    from { transform: translateX(-20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}} />
        </div>
    );
};

export default TopoSortLab;

