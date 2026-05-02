import React, { useState, useMemo } from 'react';

const TreeForestLab = () => {
    const [mode, setMode] = useState('forest'); // 'forest' or 'binary'
    const [nodes, setNodes] = useState([
        { id: 'A', parent: null, color: '#00e5ff' },
        { id: 'B', parent: 'A', color: '#00e5ff' },
        { id: 'C', parent: 'A', color: '#00e5ff' },
        { id: 'D', parent: null, color: '#10b981' },
        { id: 'E', parent: 'D', color: '#10b981' },
        { id: 'F', parent: null, color: '#f59e0b' }
    ]);
    const [newNodeId, setNewNodeId] = useState('');
    const [newParentId, setNewParentId] = useState('');

    // Logic for Forest -> Binary Tree conversion (Left-Child Right-Sibling)
    const forestToBinary = useMemo(() => {
        const roots = nodes.filter(n => !n.parent);
        
        const buildBinary = (nodeId) => {
            const node = nodes.find(n => n.id === nodeId);
            if (!node) return null;

            const children = nodes.filter(n => n.parent === nodeId);
            
            // Left child in binary tree is the first child in forest
            let leftChild = children.length > 0 ? buildBinary(children[0].id) : null;
            
            // Right child in binary tree is the next sibling in forest
            let rightChild = null;
            
            const parent = nodes.find(n => n.id === node.parent);
            if (parent) {
                const siblings = nodes.filter(n => n.parent === parent.id);
                const idx = siblings.findIndex(s => s.id === nodeId);
                if (idx < siblings.length - 1) {
                    rightChild = buildBinary(siblings[idx + 1].id);
                }
            }

            return { ...node, left: leftChild, right: rightChild };
        };

        if (roots.length === 0) return null;

        // Convert roots to binary nodes
        const binaryRoots = roots.map(root => buildBinary(root.id));
        
        // Chain the roots as right siblings
        for (let i = 0; i < binaryRoots.length - 1; i++) {
            let current = binaryRoots[i];
            while (current.right) { current = current.right; }
            current.right = binaryRoots[i + 1];
        }

        return binaryRoots[0];
    }, [nodes]);

    const addNode = () => {
        if (!newNodeId || nodes.find(n => n.id === newNodeId)) return;
        const color = newParentId ? (nodes.find(n => n.id === newParentId)?.color || '#fff') : 
            (['#00e5ff', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][nodes.filter(n => !n.parent).length % 5]);
        
        setNodes([...nodes, { id: newNodeId, parent: newParentId || null, color }]);
        setNewNodeId('');
    };

    const removeNode = (id) => {
        setNodes(nodes.filter(n => n.id !== id && n.parent !== id));
    };

    const renderForestNodes = (parentId, x, y, spacing) => {
        const children = nodes.filter(n => n.parent === parentId);
        return children.map((node, i) => {
            const childX = x - (children.length - 1) * spacing / 2 + i * spacing;
            const childY = y + 80;
            return (
                <g key={node.id} className="animate-pop-in">
                    <line x1={x} y1={y} x2={childX} y2={childY} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <circle cx={childX} cy={childY} r="18" fill="#1e293b" stroke={node.color} strokeWidth="2" />
                    <text x={childX} y={childY} dy=".35em" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">{node.id}</text>
                    {renderForestNodes(node.id, childX, childY, spacing / 1.5)}
                </g>
            );
        });
    };

    const renderBinaryTree = (node, x, y, spacing) => {
        if (!node) return null;
        return (
            <g className="animate-pop-in">
                {node.left && <line x1={x} y1={y} x2={x - spacing} y2={y + 70} stroke="#00e5ff" strokeWidth="2" strokeDasharray="3,3" />}
                {node.right && <line x1={x} y1={y} x2={x + spacing} y2={y + 70} stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" />}
                
                <circle cx={x} cy={y} r="20" fill="#1e293b" stroke={node.color} strokeWidth="3" />
                <text x={x} y={y} dy=".35em" textAnchor="middle" fill="#fff" fontWeight="bold">{node.id}</text>
                
                {node.left && (
                    <g transform={`translate(${x - spacing/2}, ${y + 25})`}>
                        <text fontSize="8" fill="#00e5ff" textAnchor="middle">CHILD</text>
                    </g>
                )}
                {node.right && (
                    <g transform={`translate(${x + spacing/2}, ${y + 25})`}>
                        <text fontSize="8" fill="#f59e0b" textAnchor="middle">SIBLING</text>
                    </g>
                )}

                {renderBinaryTree(node.left, x - spacing, y + 70, spacing * 0.6)}
                {renderBinaryTree(node.right, x + spacing, y + 70, spacing * 0.6)}
            </g>
        );
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#8b5cf6', borderRadius: '50%', boxShadow: '0 0 10px #8b5cf6' }}></div>
                        <h3>树/森林与二叉树转换实验室 (Tree Morph)</h3>
                    </div>
                    <div className="badge">LEFT-CHILD / RIGHT-SIBLING RULE</div>
                </div>

                <div className="blueprint-content">
                    {/* Mode Toggle */}
                    <div className="ds-control-panel" style={{ marginBottom: '20px', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <button 
                            className={`btn-glow ${mode === 'forest' ? 'active' : ''}`} 
                            onClick={() => setMode('forest')}
                            style={{ margin: 0, width: '180px', borderColor: mode === 'forest' ? '#00e5ff' : '#1e293b' }}
                        >
                            原始森林 (FOREST)
                        </button>
                        <div style={{ color: '#475569', fontWeight: 'bold' }}>➔</div>
                        <button 
                            className={`btn-glow ${mode === 'binary' ? 'active' : ''}`} 
                            onClick={() => setMode('binary')}
                            style={{ margin: 0, width: '180px', borderColor: mode === 'binary' ? '#00e5ff' : '#1e293b' }}
                        >
                            二叉树 (BINARY TREE)
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '25px' }}>
                        {/* Canvas Area */}
                        <div className="canvas-area" style={{ flex: 1, height: '450px', position: 'relative' }}>
                            <svg width="100%" height="100%" viewBox="0 0 800 450">
                                {mode === 'forest' ? (
                                    <g transform="translate(0, 30)">
                                        {nodes.filter(n => !n.parent).map((root, i, arr) => (
                                            <g key={root.id} transform={`translate(${(i + 1) * 800 / (arr.length + 1)}, 50)`}>
                                                <circle r="22" fill="#1e293b" stroke={root.color} strokeWidth="3" />
                                                <text dy=".35em" textAnchor="middle" fill="#fff" fontWeight="bold">{root.id}</text>
                                                {renderForestNodes(root.id, 0, 0, 100)}
                                            </g>
                                        ))}
                                    </g>
                                ) : (
                                    <g transform="translate(400, 50)">
                                        {renderBinaryTree(forestToBinary, 0, 0, 150)}
                                    </g>
                                )}
                            </svg>
                        </div>

                        {/* Editor Sidebar */}
                        <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div className="ds-control-panel glass-card" style={{ padding: '15px' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.65rem', marginBottom: '15px', letterSpacing: '1px' }}>节点编辑器 // NODE_EDIT</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <input 
                                        type="text" placeholder="节点 ID (如 G)" 
                                        value={newNodeId} onChange={e => setNewNodeId(e.target.value.toUpperCase())}
                                        style={{ background: '#0f172a', border: '1px solid #1e293b', color: '#fff', padding: '8px', borderRadius: '4px' }}
                                    />
                                    <select 
                                        value={newParentId} onChange={e => setNewParentId(e.target.value)}
                                        style={{ background: '#0f172a', border: '1px solid #1e293b', color: '#fff', padding: '8px', borderRadius: '4px' }}
                                    >
                                        <option value="">(设为根节点)</option>
                                        {nodes.map(n => <option key={n.id} value={n.id}>父节点: {n.id}</option>)}
                                    </select>
                                    <button className="btn-glow" onClick={addNode} style={{ margin: 0, padding: '8px' }}>添加节点</button>
                                </div>
                            </div>

                            <div className="ds-control-panel glass-card" style={{ flex: 1, padding: '15px', overflowY: 'auto' }}>
                                <h4 style={{ color: '#475569', fontSize: '0.65rem', marginBottom: '10px' }}>结构概览 // STRUCTURE</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {nodes.map(node => (
                                        <div key={node.id} style={{ 
                                            padding: '4px 8px', background: 'rgba(255,255,255,0.05)', 
                                            borderRadius: '4px', fontSize: '0.75rem', color: node.color,
                                            border: `1px solid ${node.color}33`, display: 'flex', alignItems: 'center', gap: '5px'
                                        }}>
                                            {node.id} {node.parent && <span style={{ color: '#475569' }}>←{node.parent}</span>}
                                            <span onClick={() => removeNode(node.id)} style={{ cursor: 'pointer', color: '#ef4444', fontWeight: 'bold', marginLeft: '5px' }}>×</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="ds-control-panel glass-card" style={{ marginTop: '20px', padding: '20px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                            <div>
                                <h4 style={{ color: '#00e5ff', fontSize: '0.8rem', marginBottom: '10px' }}>转换法则 (The Rule):</h4>
                                <p style={{ color: '#94a3b8', fontSize: '0.85rem', fontStyle: 'italic' }}>
                                    "左孩子不变（长子），兄弟变右孩"
                                </p>
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.8rem', lineHeight: '1.6' }}>
                                <span style={{ color: '#00e5ff' }}>蓝色虚线</span> 表示原本的父子关系（二叉树中的左孩子）<br/>
                                <span style={{ color: '#f59e0b' }}>橙色虚线</span> 表示原本的兄弟关系（二叉树中的右孩子）
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TreeForestLab;
