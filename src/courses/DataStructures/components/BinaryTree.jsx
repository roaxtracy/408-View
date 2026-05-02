import React, { useState } from 'react';

const BinaryTreeLab = () => {
    const [tree] = useState({
        value: 'A',
        left: {
            value: 'B',
            left: { value: 'D', left: null, right: null },
            right: { value: 'E', left: null, right: null }
        },
        right: {
            value: 'C',
            left: { value: 'F', left: null, right: null },
            right: { value: 'G', left: null, right: null }
        }
    });

    const [traversalResult, setTraversalResult] = useState([]);
    const [activeNode, setActiveNode] = useState(null);
    const [running, setRunning] = useState(false);
    const [algoStack, setAlgoStack] = useState([]); // For recursion stack
    const [algoQueue, setAlgoQueue] = useState([]); // For level order queue
    const [status, setStatus] = useState('READY');

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    const traverse = async (type) => {
        setRunning(true);
        setTraversalResult([]);
        setAlgoStack([]);
        setAlgoQueue([]);
        const result = [];

        const visit = async (node) => {
            if (!node) return;
            
            // Push to visualization stack
            setAlgoStack(prev => [...prev, node.value]);
            setStatus(`VISITING_NODE: ${node.value} // PUSH_TO_STACK`);
            setActiveNode(node.value);
            await sleep(800);
            
            if (type === 'pre') {
                result.push(node.value);
                setTraversalResult([...result]);
                await visit(node.left);
                await visit(node.right);
            } else if (type === 'in') {
                await visit(node.left);
                result.push(node.value);
                setTraversalResult([...result]);
                await visit(node.right);
            } else if (type === 'post') {
                await visit(node.left);
                await visit(node.right);
                result.push(node.value);
                setTraversalResult([...result]);
            }

            // Pop from visualization stack
            setStatus(`BACKTRACKING_FROM: ${node.value} // POP_FROM_STACK`);
            setAlgoStack(prev => prev.slice(0, -1));
            await sleep(400);
        };

        const levelOrder = async () => {
            const queue = [tree];
            setAlgoQueue([tree.value]);
            setStatus('STARTING_LEVEL_ORDER // ENQUEUE_ROOT');
            
            while (queue.length > 0) {
                const node = queue.shift();
                setAlgoQueue(prev => prev.slice(1));
                
                if (!node) continue;
                setActiveNode(node.value);
                result.push(node.value);
                setTraversalResult([...result]);
                setStatus(`DEQUEUE: ${node.value} // PROCESSING`);
                await sleep(800);
                
                if (node.left) {
                    queue.push(node.left);
                    setAlgoQueue(prev => [...prev, node.left.value]);
                    setStatus(`ENQUEUE_LEFT: ${node.left.value}`);
                    await sleep(400);
                }
                if (node.right) {
                    queue.push(node.right);
                    setAlgoQueue(prev => [...prev, node.right.value]);
                    setStatus(`ENQUEUE_RIGHT: ${node.right.value}`);
                    await sleep(400);
                }
            }
        };

        if (type === 'level') await levelOrder();
        else await visit(tree);

        setActiveNode(null);
        setStatus('TRAVERSAL_COMPLETE');
        setRunning(false);
    };

    const renderTree = (node, x, y, spacing) => {
        if (!node) return null;
        const isActive = activeNode === node.value;
        const isProcessed = traversalResult.includes(node.value);
        
        return (
            <g className="tree-node animate-pop-in">
                {node.left && (
                    <line x1={x} y1={y} x2={x - spacing} y2={y + 70} stroke={isProcessed && traversalResult.includes(node.left.value) ? '#00e5ff' : 'rgba(0, 229, 255, 0.1)'} strokeWidth="2" style={{ transition: 'all 0.5s' }} />
                )}
                {node.right && (
                    <line x1={x} y1={y} x2={x + spacing} y2={y + 70} stroke={isProcessed && traversalResult.includes(node.right.value) ? '#00e5ff' : 'rgba(0, 229, 255, 0.1)'} strokeWidth="2" style={{ transition: 'all 0.5s' }} />
                )}
                <circle 
                    cx={x} cy={y} r="25" 
                    fill={isActive ? '#00e5ff' : '#1e293b'} 
                    stroke={isProcessed ? '#00e5ff' : '#475569'} 
                    strokeWidth="3" 
                    style={{ transition: 'all 0.3s', filter: isActive ? 'drop-shadow(0 0 15px #00e5ff)' : 'none' }} 
                />
                <text x={x} y={y} dy=".35em" textAnchor="middle" fill={isActive ? '#1e293b' : '#fff'} fontWeight="bold">{node.value}</text>
                {renderTree(node.left, x - spacing, y + 70, spacing / 1.8)}
                {renderTree(node.right, x + spacing, y + 70, spacing / 1.8)}
            </g>
        );
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#00e5ff', borderRadius: '50%', boxShadow: '0 0 10px #00e5ff' }}></div>
                        <h3>二叉树遍历实验室 (Traversal Lab)</h3>
                    </div>
                    <div className="badge">NON-LINEAR // RECURSION VISUALIZER</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    <div className="canvas-area" style={{ flex: 1, height: '450px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', position: 'relative' }}>
                        <svg width="100%" height="100%" viewBox="0 0 600 350">
                            {renderTree(tree, 300, 50, 150)}
                        </svg>
                        
                        {/* Status Overlay */}
                        <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(15, 23, 42, 0.9)', padding: '10px 20px', borderRadius: '8px', border: '1px solid rgba(0, 229, 255, 0.2)', fontFamily: 'monospace', fontSize: '0.8rem', color: '#00e5ff' }}>
                            <span style={{ color: '#64748b' }}>STATUS:</span> {status}
                        </div>
                    </div>

                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {/* Control Panel */}
                        <div className="ds-control-panel glass-card" style={{ padding: '20px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>遍历策略 // STRATEGY</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <button className="btn-glow" onClick={() => traverse('pre')} disabled={running} style={{ fontSize: '0.8rem', padding: '10px' }}>先序 (PreOrder)</button>
                                <button className="btn-glow" onClick={() => traverse('in')} disabled={running} style={{ fontSize: '0.8rem', padding: '10px' }}>中序 (InOrder)</button>
                                <button className="btn-glow" onClick={() => traverse('post')} disabled={running} style={{ fontSize: '0.8rem', padding: '10px' }}>后序 (PostOrder)</button>
                                <button className="btn-glow" onClick={() => traverse('level')} disabled={running} style={{ fontSize: '0.8rem', padding: '10px' }}>层序 (LevelOrder)</button>
                            </div>
                        </div>

                        {/* Internal State Monitor (Stack/Queue) */}
                        <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px', letterSpacing: '1px' }}>内存状态监测 // INTERNAL_STATE</h4>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {/* Stack Visualization */}
                                <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ color: '#64748b', fontSize: '0.65rem', marginBottom: '10px' }}>{algoQueue.length > 0 ? 'QUEUE (FIFO)' : 'RECURSION_STACK (LIFO)'}</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignContent: 'flex-start' }}>
                                        {(algoQueue.length > 0 ? algoQueue : algoStack).map((v, i) => (
                                            <div key={i} style={{ 
                                                padding: '5px 12px', background: '#00e5ff22', border: '1px solid #00e5ff', 
                                                borderRadius: '4px', color: '#00e5ff', fontSize: '0.9rem', fontWeight: 'bold',
                                                animation: 'popIn 0.3s ease'
                                            }}>
                                                {v}
                                            </div>
                                        ))}
                                        {(algoStack.length === 0 && algoQueue.length === 0) && <span style={{ color: '#1e293b', fontSize: '0.8rem' }}>IDLE</span>}
                                    </div>
                                </div>

                                {/* Traversal Output */}
                                <div style={{ height: '100px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '15px' }}>
                                    <div style={{ color: '#64748b', fontSize: '0.65rem', marginBottom: '10px' }}>TRAVERSAL_OUTPUT</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                        {traversalResult.map((v, i) => (
                                            <span key={i} style={{ color: '#fff', fontWeight: 'bold' }}>{v}{i < traversalResult.length - 1 ? ' → ' : ''}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes popIn {
                    0% { transform: scale(0.5); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
            `}} />
        </div>
    );
};

export default BinaryTreeLab;

