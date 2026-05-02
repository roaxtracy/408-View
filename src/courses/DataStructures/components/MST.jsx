import React, { useState } from 'react';

const MSTLab = () => {
    const nodes = {
        0: { x: 100, y: 150 },
        1: { x: 250, y: 50 },
        2: { x: 250, y: 250 },
        3: { x: 450, y: 50 },
        4: { x: 450, y: 250 },
        5: { x: 550, y: 150 }
    };

    const edges = [
        { u: 0, v: 1, w: 6 },
        { u: 0, v: 2, w: 1 },
        { u: 0, v: 3, w: 5 },
        { u: 1, v: 2, w: 5 },
        { u: 1, v: 3, w: 3 },
        { u: 2, v: 3, w: 5 },
        { u: 2, v: 4, w: 6 },
        { u: 3, v: 4, w: 2 },
        { u: 3, v: 5, w: 4 },
        { u: 4, v: 5, w: 6 }
    ];

    const [mstEdges, setMstEdges] = useState([]);
    const [visitedNodes, setVisitedNodes] = useState(new Set());
    const [activeEdge, setActiveEdge] = useState(null);
    const [running, setRunning] = useState(false);
    const [totalWeight, setTotalWeight] = useState(0);
    const [algo, setAlgo] = useState('prim'); // 'prim' or 'kruskal'
    const [sortedEdges, setSortedEdges] = useState([]);
    const [edgeIdx, setEdgeIdx] = useState(-1);
    const [status, setStatus] = useState('READY');

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const reset = () => {
        setMstEdges([]);
        setVisitedNodes(new Set());
        setTotalWeight(0);
        setActiveEdge(null);
        setSortedEdges([]);
        setEdgeIdx(-1);
        setStatus('READY');
    };

    const runPrim = async () => {
        setRunning(true);
        reset();
        setStatus('PRIM: STARTING FROM NODE 0...');
        setVisitedNodes(new Set([0]));
        let visited = new Set([0]);
        let currentMst = [];
        let totalW = 0;

        while (visited.size < Object.keys(nodes).length) {
            let minEdge = null;
            let minW = Infinity;

            for (let edge of edges) {
                const uIn = visited.has(edge.u);
                const vIn = visited.has(edge.v);
                if ((uIn && !vIn) || (!uIn && vIn)) {
                    if (edge.w < minW) {
                        minW = edge.w;
                        minEdge = edge;
                    }
                }
            }

            if (minEdge) {
                setActiveEdge(minEdge);
                setStatus(`PRIM: FOUND MIN EDGE (${minEdge.u}-${minEdge.v}) WITH WEIGHT ${minEdge.w}`);
                await sleep(1000);
                
                visited.add(minEdge.u);
                visited.add(minEdge.v);
                currentMst.push(minEdge);
                totalW += minEdge.w;

                setVisitedNodes(new Set(visited));
                setMstEdges([...currentMst]);
                setTotalWeight(totalW);
                setActiveEdge(null);
                await sleep(500);
            } else {
                break;
            }
        }
        setStatus('PRIM: MST COMPLETE');
        setRunning(false);
    };

    const runKruskal = async () => {
        setRunning(true);
        reset();
        setStatus('KRUSKAL: SORTING EDGES BY WEIGHT...');
        const sorted = [...edges].sort((a, b) => a.w - b.w);
        setSortedEdges(sorted);
        await sleep(1500);

        let parent = {};
        Object.keys(nodes).forEach(id => parent[id] = id);

        const find = (i) => {
            if (parent[i] === i) return i;
            return find(parent[i]);
        };

        const union = (i, j) => {
            let rootI = find(i);
            let rootJ = find(j);
            if (rootI !== rootJ) {
                parent[rootI] = rootJ;
                return true;
            }
            return false;
        };

        let currentMst = [];
        let totalW = 0;
        let count = 0;

        for (let i = 0; i < sorted.length; i++) {
            const edge = sorted[i];
            setEdgeIdx(i);
            setActiveEdge(edge);
            setStatus(`KRUSKAL: CHECKING EDGE (${edge.u}-${edge.v}) WEIGHT ${edge.w}...`);
            await sleep(1000);

            if (find(edge.u) !== find(edge.v)) {
                union(edge.u, edge.v);
                currentMst.push(edge);
                totalW += edge.w;
                setMstEdges([...currentMst]);
                setTotalWeight(totalW);
                setStatus(`KRUSKAL: EDGE ACCEPTED (NO CYCLE)`);
                count++;
                
                // Update visited nodes for visual feedback
                const newVisited = new Set();
                Object.keys(parent).forEach(id => {
                    if (find(id) !== id || Object.values(parent).includes(id)) {
                        newVisited.add(parseInt(id));
                    }
                });
                setVisitedNodes(newVisited);
            } else {
                setStatus(`KRUSKAL: EDGE REJECTED (WOULD FORM A CYCLE)`);
            }

            await sleep(800);
            setActiveEdge(null);
            if (count === Object.keys(nodes).length - 1) break;
        }
        
        setStatus('KRUSKAL: MST COMPLETE');
        setRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#00e5ff', borderRadius: '50%', boxShadow: '0 0 10px #00e5ff' }}></div>
                        <h3>最小生成树实验室 (MST Laboratory)</h3>
                    </div>
                    <div className="badge">GRAPH ALGORITHMS // {algo.toUpperCase()}</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, height: '500px', padding: '20px', position: 'relative' }}>
                        <svg width="100%" height="100%" viewBox="0 0 650 350" preserveAspectRatio="xMidYMid meet">
                            {/* All Edges */}
                            {edges.map((edge, i) => {
                                const inMst = mstEdges.some(e => (e.u === edge.u && e.v === edge.v));
                                const isActive = activeEdge && (activeEdge.u === edge.u && activeEdge.v === edge.v);
                                return (
                                    <g key={i}>
                                        <line 
                                            x1={nodes[edge.u].x} y1={nodes[edge.u].y} 
                                            x2={nodes[edge.v].x} y2={nodes[edge.v].y} 
                                            stroke={isActive ? '#f59e0b' : (inMst ? '#00e5ff' : 'rgba(255,255,255,0.05)')} 
                                            strokeWidth={inMst || isActive ? 4 : 2}
                                            strokeDasharray={isActive ? "5,5" : "none"}
                                            style={{ transition: 'all 0.4s' }}
                                        />
                                        <circle 
                                            cx={(nodes[edge.u].x + nodes[edge.v].x)/2} 
                                            cy={(nodes[edge.u].y + nodes[edge.v].y)/2} 
                                            r="12" fill="#0f172a" stroke={inMst || isActive ? '#00e5ff' : '#1e293b'}
                                        />
                                        <text 
                                            x={(nodes[edge.u].x + nodes[edge.v].x)/2} 
                                            y={(nodes[edge.u].y + nodes[edge.v].y)/2} 
                                            dy=".35em" textAnchor="middle"
                                            fill={inMst || isActive ? '#00e5ff' : '#475569'} 
                                            fontSize="10" fontWeight="bold"
                                        >
                                            {edge.w}
                                        </text>
                                    </g>
                                );
                            })}
                            {/* Nodes */}
                            {Object.entries(nodes).map(([id, pos]) => {
                                const isVisited = visitedNodes.has(parseInt(id));
                                return (
                                    <g key={id} className="tree-node">
                                        <circle 
                                            cx={pos.x} cy={pos.y} r="25" 
                                            fill={isVisited ? 'rgba(0, 229, 255, 0.1)' : '#1e293b'} 
                                            stroke={isVisited ? '#00e5ff' : '#475569'} 
                                            strokeWidth="3" 
                                            style={{ transition: 'all 0.4s' }}
                                        />
                                        <text x={pos.x} y={pos.y} dy=".35em" textAnchor="middle" fill="#fff" fontWeight="bold">{id}</text>
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Kruskal Sorted List Overlay */}
                        {algo === 'kruskal' && sortedEdges.length > 0 && (
                            <div style={{ 
                                position: 'absolute', bottom: '20px', left: '20px', 
                                background: 'rgba(15, 23, 42, 0.9)', padding: '15px', 
                                borderRadius: '8px', border: '1px solid rgba(0, 229, 255, 0.2)',
                                width: '200px'
                            }}>
                                <div style={{ fontSize: '0.6rem', color: '#64748b', marginBottom: '10px', textTransform: 'uppercase' }}>Sorted Edges (Weight)</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                    {sortedEdges.map((e, i) => (
                                        <div key={i} style={{ 
                                            padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem',
                                            background: i === edgeIdx ? '#f59e0b' : (mstEdges.some(me => me.u === e.u && me.v === e.v) ? '#00e5ff33' : 'rgba(255,255,255,0.05)'),
                                            color: i === edgeIdx ? '#000' : (mstEdges.some(me => me.u === e.u && me.v === e.v) ? '#00e5ff' : '#475569'),
                                            border: `1px solid ${i === edgeIdx ? '#f59e0b' : 'transparent'}`
                                        }}>
                                            {e.w}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="ds-control-panel glass-card" style={{ padding: '20px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>算法选择 // ALGO SELECT</h4>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                                <button 
                                    className={`btn-glow ${algo === 'prim' ? 'active' : ''}`}
                                    onClick={() => setAlgo('prim')}
                                    disabled={running}
                                    style={{ flex: 1, margin: 0, padding: '10px', borderColor: algo === 'prim' ? '#00e5ff' : '#1e293b' }}
                                >
                                    Prim
                                </button>
                                <button 
                                    className={`btn-glow ${algo === 'kruskal' ? 'active' : ''}`}
                                    onClick={() => setAlgo('kruskal')}
                                    disabled={running}
                                    style={{ flex: 1, margin: 0, padding: '10px', borderColor: algo === 'kruskal' ? '#00e5ff' : '#1e293b' }}
                                >
                                    Kruskal
                                </button>
                            </div>
                            <button 
                                className="btn-glow" 
                                onClick={algo === 'prim' ? runPrim : runKruskal} 
                                disabled={running} 
                                style={{ margin: 0, width: '100%', background: 'linear-gradient(90deg, #00e5ff22, transparent)' }}
                            >
                                {running ? '运行中...' : `启动 ${algo === 'prim' ? 'Prim' : 'Kruskal'} 算法`}
                            </button>
                            <button 
                                className="btn-glow" 
                                onClick={reset} 
                                disabled={running} 
                                style={{ marginTop: '10px', width: '100%', borderColor: '#64748b', color: '#64748b' }}
                            >
                                重置画布
                            </button>
                        </div>

                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '20px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>系统反馈 // FEEDBACK</h4>
                            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '20px' }}>
                                <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '5px' }}>STATUS</div>
                                <div style={{ color: '#00e5ff', fontFamily: 'monospace', fontSize: '0.9rem' }}>{status}</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase' }}>MST 总权重</div>
                                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#00e5ff', fontFamily: 'Share Tech Mono, monospace' }}>{totalWeight}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MSTLab;

