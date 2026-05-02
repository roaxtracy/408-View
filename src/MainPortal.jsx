import React, { useState } from 'react';
import CompOrgApp from './courses/CompOrg/CompOrgApp';
import DSApp from './courses/DataStructures/DSApp';
import OSApp from './courses/OperatingSystem/OSApp';
import NetworkApp from './courses/ComputerNetwork/NetworkApp';

const MainPortal = () => {
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Routing Logic
    if (selectedCourse === 'comporg') return <CompOrgApp onExit={() => setSelectedCourse(null)} />;
    if (selectedCourse === 'datastructures') return <DSApp onExit={() => setSelectedCourse(null)} />;
    if (selectedCourse === 'os') return <OSApp onExit={() => setSelectedCourse(null)} />;
    if (selectedCourse === 'network') return <NetworkApp onExit={() => setSelectedCourse(null)} />;

    return (
        <div className="portal-container animate-fade-in" style={{
            minHeight: '100vh',
            background: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Share Tech Mono', sans-serif", padding: '40px', position: 'relative', overflow: 'hidden'
        }}>
            <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%)' }}></div>
            <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)' }}></div>

            <div style={{ textAlign: 'center', marginBottom: '60px', zIndex: 1 }}>
                <h1 className="glitch-text" data-text="408-可视化枢纽" style={{ fontSize: '4rem', margin: '0 0 10px 0', textShadow: '0 0 40px rgba(16, 185, 129, 0.3)' }}>
                    408-可视化枢纽
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1rem', letterSpacing: '5px', textTransform: 'uppercase' }}>Precision Engineering // Algorithmic Excellence</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px', maxWidth: '1200px', width: '100%', zIndex: 1 }}>
                
                {/* DS Card */}
                <div className="portal-card glass-card" onClick={() => setSelectedCourse('datastructures')} style={{ padding: '40px', borderRadius: '20px', cursor: 'pointer', border: '1px solid rgba(16, 185, 129, 0.2)', transition: 'all 0.3s' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>🌲</div>
                    <h2 style={{ color: '#10b981', fontSize: '2rem', marginBottom: '10px' }}>数据结构与算法</h2>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>DS-CORE // 探索数据组织与效率。包含动态链表、二叉树、图论及排序算法。</p>
                    <div className="badge" style={{ background: '#10b98122', color: '#10b981' }}>ALGO_DRIVEN</div>
                </div>

                {/* CO Card */}
                <div className="portal-card glass-card" onClick={() => setSelectedCourse('comporg')} style={{ padding: '40px', borderRadius: '20px', cursor: 'pointer', border: '1px solid rgba(0, 229, 255, 0.2)', transition: 'all 0.3s' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>⚙️</div>
                    <h2 style={{ color: '#00e5ff', fontSize: '2rem', marginBottom: '10px' }}>计算机组成原理</h2>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>HW-CORE // 洞察硬件底层的精密逻辑。包含 CPU 数据通路、存储阵列与指令流。</p>
                    <div className="badge" style={{ background: '#00e5ff22', color: '#00e5ff' }}>HARDWARE_LEVEL</div>
                </div>

                {/* OS Card */}
                <div className="portal-card glass-card" onClick={() => setSelectedCourse('os')} style={{ padding: '40px', borderRadius: '20px', cursor: 'pointer', border: '1px solid rgba(245, 158, 11, 0.2)', transition: 'all 0.3s' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>🐧</div>
                    <h2 style={{ color: '#f59e0b', fontSize: '2rem', marginBottom: '10px' }}>操作系统</h2>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>OS-CORE // 掌控资源调度的核心秘密。包含进程同步、内存分配与磁盘调度算法。</p>
                    <div className="badge" style={{ background: '#f59e0b22', color: '#f59e0b' }}>KERNEL_LOGIC</div>
                </div>

                {/* Network Card */}
                <div className="portal-card glass-card" onClick={() => setSelectedCourse('network')} style={{ padding: '40px', borderRadius: '20px', cursor: 'pointer', border: '1px solid rgba(139, 92, 246, 0.2)', transition: 'all 0.3s' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>🌐</div>
                    <h2 style={{ color: '#8b5cf6', fontSize: '2rem', marginBottom: '10px' }}>计算机网络</h2>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>NET-CORE // 连接万物的协议桥梁。包含 TCP/IP 栈、路由控制与流量管控机制。</p>
                    <div className="badge" style={{ background: '#8b5cf622', color: '#8b5cf6' }}>STACK_PROTO</div>
                </div>

            </div>
            
            <div style={{ marginTop: '60px', color: '#475569', fontSize: '0.8rem', letterSpacing: '2px' }}>
                408 UNIFIED HUB STATUS: <span style={{ color: '#10b981' }}>FULLY_OPERATIONAL</span> // ALL FOUR PILLARS SYNCED
            </div>
        </div>
    );
};

export default MainPortal;

