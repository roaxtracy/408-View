import React, { useState } from 'react';
import SchedulingLab from './components/Scheduling';
import MemoryManagementLab from './components/MemoryManagement';
import BankerAlgoLab from './components/BankerAlgo';
import DiskSchedulingLab from './components/DiskScheduling';

const OSDashboard = ({ onNavigate, onExit }) => (
    <div className="module-content active animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <button className="btn-outline" onClick={onExit} style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>⏏</span> 返回 408 枢纽大厅
            </button>
            <div style={{ color: '#f59e0b', fontWeight: 'bold', letterSpacing: '1px' }}>OS-CORE // 操作系统</div>
        </div>
        
        <div className="hero-card glass-card" style={{ padding: '40px', borderRadius: '16px', marginBottom: '32px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.1))', border: '1px solid rgba(245,158,11,0.2)' }}>
            <h1 style={{ fontSize: '3rem', color: '#fff', textShadow: '0 0 20px #f59e0b', marginBottom: '16px' }}>掌控系统资源调度</h1>
            <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>408 交互式操作系统可视化实验室。深入进程、内存与文件系统内核。</p>
        </div>

        <div className="grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
                { id: 'scheduling', title: '进程调度', desc: 'RR, FCFS, SJF 算法动态时序图演示。', icon: '⏱️', color: '#f59e0b' },
                { id: 'memory', title: '内存管理', desc: '页式存储、TLB 快表与页面置换算法 (LRU/FIFO/CLOCK)。', icon: '🧠', color: '#10b981' },
                { id: 'deadlock', title: '死锁避免', desc: '银行家算法 (Banker) 安全序列实时计算。', icon: '🔒', color: '#ef4444' },
                { id: 'disk', title: '磁盘调度', desc: 'SCAN, SSTF 磁头移动轨迹实时模拟。', icon: '💿', color: '#00e5ff' }
            ].map(lab => (
                <div key={lab.id} className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'all 0.3s', border: `1px solid ${lab.color}33` }} 
                     onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = lab.color; }} 
                     onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = `${lab.color}33`; }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{lab.icon}</div>
                    <h3 style={{ marginBottom: '8px', color: lab.color }}>{lab.title}</h3>
                    <p style={{ color: '#94a3b8', marginBottom: '20px', fontSize: '0.9rem' }}>{lab.desc}</p>
                    <button className="btn-primary" style={{ width: '100%', background: lab.color, borderColor: lab.color, color: '#000', fontWeight: 'bold' }} onClick={() => onNavigate(lab.id)}>进入实验室</button>
                </div>
            ))}
        </div>
    </div>
);

const OSApp = ({ onExit }) => {
    const [currentModule, setCurrentModule] = useState('dashboard');

    const modules = {
        'dashboard': { title: '终端概览 (Dashboard)', component: <OSDashboard onNavigate={setCurrentModule} onExit={onExit} />, icon: '📊' },
        'scheduling': { title: '进程调度 (CPU)', component: <SchedulingLab />, icon: '⏱️' },
        'memory': { title: '内存管理 (Memory)', component: <MemoryManagementLab />, icon: '🧠' },
        'deadlock': { title: '死锁避免 (Lock)', component: <BankerAlgoLab />, icon: '🔒' },
        'disk': { title: '磁盘调度 (Disk)', component: <DiskSchedulingLab />, icon: '💿' }
    };




    return (
        <div className="app-container os-theme" style={{ background: '#020617', minHeight: '100vh', padding: '20px', color: '#fff' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px 20px', borderBottom: '1px solid rgba(245,158,11,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '2px', color: '#f59e0b' }}>OS-CORE // SYSTEM_KERNEL</div>
                </div>
                <div style={{ display: 'flex', gap: '15px', fontSize: '0.8rem', color: '#64748b' }}>
                    <div>KERNEL: 6.1.0-BLUEPRINT</div>
                    <div style={{ color: '#10b981' }}>UPTIME: 99.9%</div>
                </div>
            </header>

            <div style={{ display: 'flex', gap: '20px', marginTop: '20px', height: 'calc(100vh - 120px)' }}>
                <aside style={{ width: '280px', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(245,158,11,0.1)' }}>
                    <button onClick={onExit} style={{ width: '100%', padding: '12px', background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '8px', marginBottom: '20px', cursor: 'pointer', fontWeight: 'bold' }}>
                        返回大厅
                    </button>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {Object.keys(modules).map(key => (
                            <li key={key} onClick={() => setCurrentModule(key)} style={{ 
                                padding: '12px 15px', borderRadius: '8px', cursor: 'pointer', marginBottom: '5px',
                                background: currentModule === key ? 'rgba(245,158,11,0.1)' : 'transparent',
                                color: currentModule === key ? '#f59e0b' : '#94a3b8',
                                borderLeft: currentModule === key ? '3px solid #f59e0b' : '3px solid transparent'
                            }}>
                                <span style={{ marginRight: '10px' }}>{modules[key].icon}</span>
                                {modules[key].title}
                            </li>
                        ))}
                    </ul>
                </aside>
                <main style={{ flex: 1, background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', padding: '30px', border: '1px solid rgba(255,255,255,0.05)', overflowY: 'auto' }}>
                    {modules[currentModule].component}
                </main>
            </div>
        </div>
    );
};

export default OSApp;
