import React, { useState } from 'react';
import AVLTreeLab from './components/AVLTree';
import DijkstraLab from './components/Dijkstra';
import KMPLab from './components/KMP';
import SortSearchLab from './components/SortSearch';
import LinkedListLab from './components/LinkedList';
import SeqListLab from './components/SeqList';
import StackLab from './components/Stack';
import QueueLab from './components/Queue';
import BinaryTreeLab from './components/BinaryTree';
import MSTLab from './components/MST';
import TopoSortLab from './components/TopoSort';
import CriticalPathLab from './components/CriticalPath';
import BinarySearchLab from './components/BinarySearch';
import QuickSortLab from './components/QuickSort';
import MergeSortLab from './components/MergeSort';
import HeapSortLab from './components/HeapSort';
import ShellSortLab from './components/ShellSort';
import HashTableLab from './components/HashTable';
import TreeForestLab from './components/TreeForest';
import BTreeLab from './components/BTree';
import GraphLab from './components/GraphLab';
import Placeholder from './components/Placeholder';

const DSApp = ({ onExit }) => {
    const [currentModuleId, setCurrentModuleId] = useState('linked-list');
    const [expandedCategories, setExpandedCategories] = useState(['linear', 'tree', 'graph', 'search', 'sort', 'string']);

    const structure = [
        {
            id: 'linear',
            title: '线性结构',
            icon: '📏',
            children: [
                { id: 'seq-list', title: '顺序表', component: <SeqListLab /> },
                { id: 'linked-list', title: '链表', component: <LinkedListLab /> },
                { id: 'stack', title: '栈', component: <StackLab /> },
                { id: 'queue', title: '队列', component: <QueueLab /> },
            ]
        },
        {
            id: 'tree',
            title: '树与二叉树',
            icon: '🌳',
            children: [
                { id: 'binary-tree', title: '二叉树遍历', component: <BinaryTreeLab /> },
                { id: 'avl-tree', title: '平衡二叉树 (AVL)', component: <AVLTreeLab /> },
                { id: 'tree-forest', title: '树与森林转换', component: <TreeForestLab /> },
            ]
        },
        {
            id: 'graph',
            title: '图论',
            icon: '🕸️',
            children: [
                { id: 'graph-base', title: '图基础 (BFS/DFS)', component: <GraphLab /> },
                { id: 'mst', title: '最小生成树 (Prim)', component: <MSTLab /> },
                { id: 'shortest-path', title: '最短路径 (Dijkstra)', component: <DijkstraLab /> },
                { id: 'topo-sort', title: '拓扑排序', component: <TopoSortLab /> },
                { id: 'critical-path', title: '关键路径', component: <CriticalPathLab /> },
            ]
        },
        {
            id: 'search',
            title: '查找算法',
            icon: '🔍',
            children: [
                { id: 'seq-search', title: '折半查找', component: <BinarySearchLab /> },
                { id: 'tree-search', title: 'B-树/B+树', component: <BTreeLab /> },
                { id: 'hash-table', title: '散列表', component: <HashTableLab /> },
            ]
        },
        {
            id: 'sort',
            title: '排序算法',
            icon: '📊',
            children: [
                { id: 'bubble-sort', title: '基础排序 (冒泡/插入)', component: <SortSearchLab /> },
                { id: 'quick-sort', title: '快速排序', component: <QuickSortLab /> },
                { id: 'merge-sort', title: '归并排序', component: <MergeSortLab /> },
                { id: 'heap-sort', title: '堆排序', component: <HeapSortLab /> },
                { id: 'shell-sort', title: '希尔排序', component: <ShellSortLab /> },
            ]
        },
        {
            id: 'string',
            title: '字符串',
            icon: '🔤',
            children: [
                { id: 'kmp-algo', title: 'KMP 模式匹配', component: <KMPLab /> },
            ]
        }
    ];

    const findComponent = () => {
        for (const cat of structure) {
            const child = cat.children.find(c => c.id === currentModuleId);
            if (child) return child.component;
        }
        return <Placeholder title="未知模块" />;
    };

    const toggleCategory = (id) => {
        setExpandedCategories(prev => 
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    return (
        <div className="ds-blueprint-module">
            {/* Sci-Fi Blueprint Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px 40px',
                background: 'rgba(15, 23, 42, 0.95)',
                borderBottom: '1px solid rgba(0, 229, 255, 0.3)',
                boxShadow: '0 0 20px rgba(0, 229, 255, 0.1)',
                zIndex: 100,
                position: 'relative'
            }}>
                <button className="btn-outline" onClick={onExit} style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.2rem' }}>⏏</span> 返回 408 大厅
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                        width: '40px', height: '40px', border: '2px solid #00e5ff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 'bold', color: '#00e5ff', borderRadius: '4px'
                    }}>DS</div>
                    <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff', letterSpacing: '2px' }}>
                        DATA STRUCTURES <span style={{ color: '#00e5ff', fontWeight: 'normal' }}> // 408 UNIFIED HUB</span>
                    </div>
                </div>
                <div style={{ color: '#64748b', fontSize: '0.8rem', fontFamily: 'monospace' }}>MOD_VER: 4.2.0-BLUEPRINT</div>
            </header>

            <div style={{ display: 'flex', height: 'calc(100vh - 75px)' }}>
                {/* Sidebar Navigation */}
                <aside style={{ 
                    width: '320px', background: 'rgba(15, 23, 42, 0.8)', 
                    borderRight: '1px solid rgba(0, 229, 255, 0.2)', 
                    overflowY: 'auto',
                    padding: '20px 0'
                }}>
                    <div style={{ padding: '0 25px 20px 25px', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '20px' }}>
                        <h4 style={{ color: '#475569', fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Syllabus Directory</h4>
                    </div>
                    
                    {structure.map(category => (
                        <div key={category.id} style={{ marginBottom: '5px' }}>
                            <div 
                                onClick={() => toggleCategory(category.id)}
                                style={{ 
                                    padding: '12px 25px', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'space-between',
                                    cursor: 'pointer',
                                    background: expandedCategories.includes(category.id) ? 'rgba(255,255,255,0.03)' : 'transparent',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <span style={{ fontSize: '1.2rem' }}>{category.icon}</span>
                                    <span style={{ fontWeight: '600', color: '#e2e8f0', fontSize: '1rem' }}>{category.title}</span>
                                </div>
                                <span style={{ color: '#64748b', fontSize: '0.8rem', transform: expandedCategories.includes(category.id) ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}>▶</span>
                            </div>
                            
                            {expandedCategories.includes(category.id) && (
                                <ul style={{ listStyle: 'none', padding: '5px 0' }}>
                                    {category.children.map(child => (
                                        <li 
                                            key={child.id}
                                            onClick={() => setCurrentModuleId(child.id)}
                                            style={{ 
                                                padding: '10px 25px 10px 60px',
                                                cursor: 'pointer',
                                                color: currentModuleId === child.id ? '#00e5ff' : '#94a3b8',
                                                background: currentModuleId === child.id ? 'rgba(0, 229, 255, 0.1)' : 'transparent',
                                                borderLeft: currentModuleId === child.id ? '3px solid #00e5ff' : '3px solid transparent',
                                                fontSize: '0.9rem',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            {child.title}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </aside>

                {/* Main Content Area */}
                <main style={{ flex: 1, padding: '30px', overflowY: 'auto', background: 'radial-gradient(circle at 50% 50%, #0f172a 0%, #020617 100%)' }}>
                    {findComponent()}
                </main>
            </div>
        </div>
    );
};

export default DSApp;

