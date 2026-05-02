import React, { useState } from 'react';
import TCPHandshakeLab from './components/TCPHandshake';
import RoutingLab from './components/RoutingLab';
import SlidingWindowLab from './components/SlidingWindow';
import DNSHTTPLab from './components/DNSHTTPLab';

const NetworkDashboard = ({ onNavigate, onExit }) => (
    <div className="module-content active animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <button className="btn-outline" onClick={onExit} style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>⏏</span> 返回 408 枢纽大厅
            </button>
            <div style={{ color: '#8b5cf6', fontWeight: 'bold', letterSpacing: '1px' }}>NET-CORE // 计算机网络</div>
        </div>
        
        <div className="hero-card glass-card" style={{ padding: '40px', borderRadius: '16px', marginBottom: '32px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1))', border: '1px solid rgba(139,92,246,0.2)' }}>
            <h1 style={{ fontSize: '3rem', color: '#fff', textShadow: '0 0 20px #8b5cf6', marginBottom: '16px' }}>连接万物之桥</h1>
            <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>408 交互式计算机网络可视化实验室。剖析 OSI 七层架构与 TCP/IP 协议栈。</p>
        </div>

        <div className="grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
                { id: 'transport', title: '传输层机制', desc: 'TCP 三次握手、四次挥手及拥塞控制窗口动态模拟。', icon: '🤝', color: '#8b5cf6' },
                { id: 'routing', title: '网络层路由', desc: 'IPv4 子网划分计算器与最长前缀匹配 (LPM) 扫描模拟。', icon: '🛣️', color: '#3b82f6' },
                { id: 'datalink', title: '数据链路层', desc: '滑动窗口协议 (GBN/SR) 及 CSMA/CD 冲突检测。', icon: '🔗', color: '#10b981' },
                { id: 'application', title: '应用层协议', desc: 'DNS 递归查询流程与 HTTP/HTTPS 报文结构解析。', icon: '🌐', color: '#f59e0b' }
            ].map(lab => (
                <div key={lab.id} className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'all 0.3s', border: `1px solid ${lab.color}33` }} 
                     onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = lab.color; }} 
                     onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = `${lab.color}33`; }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{lab.icon}</div>
                    <h3 style={{ marginBottom: '8px', color: lab.color }}>{lab.title}</h3>
                    <p style={{ color: '#94a3b8', marginBottom: '20px', fontSize: '0.9rem' }}>{lab.desc}</p>
                    <button className="btn-primary" style={{ width: '100%', background: lab.color, borderColor: lab.color, color: '#fff', fontWeight: 'bold' }} onClick={() => onNavigate(lab.id)}>进入实验室</button>
                </div>
            ))}
        </div>
    </div>
);

const NetworkApp = ({ onExit }) => {
    const [currentModule, setCurrentModule] = useState('dashboard');

    const modules = {
        'dashboard': { title: '终端概览 (Dashboard)', component: <NetworkDashboard onNavigate={setCurrentModule} onExit={onExit} />, icon: '📊' },
        'transport': { title: '传输层 (TCP/UDP)', component: <TCPHandshakeLab />, icon: '🤝' },
        'routing': { title: '网络层 (IP/Route)', component: <RoutingLab />, icon: '🛣️' },
        'datalink': { title: '链路层 (MAC/Frame)', component: <SlidingWindowLab />, icon: '🔗' },
        'application': { title: '应用层 (HTTP/DNS)', component: <DNSHTTPLab />, icon: '🌐' }
    };




    return (
        <div className="app-container net-theme" style={{ background: '#020617', minHeight: '100vh', padding: '20px', color: '#fff' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px 20px', borderBottom: '1px solid rgba(139,92,246,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '2px', color: '#8b5cf6' }}>NET-CORE // WORLD_LINK</div>
                </div>
                <div style={{ display: 'flex', gap: '15px', fontSize: '0.8rem', color: '#64748b' }}>
                    <div>STACK: IPv4/IPv6-BLUEPRINT</div>
                    <div style={{ color: '#3b82f6' }}>BANDWIDTH: 10Gbps</div>
                </div>
            </header>

            <div style={{ display: 'flex', gap: '20px', marginTop: '20px', height: 'calc(100vh - 120px)' }}>
                <aside style={{ width: '280px', background: 'rgba(15, 23, 42, 0.6)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(139,92,246,0.1)' }}>
                    <button onClick={onExit} style={{ width: '100%', padding: '12px', background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '8px', marginBottom: '20px', cursor: 'pointer', fontWeight: 'bold' }}>
                        返回大厅
                    </button>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {Object.keys(modules).map(key => (
                            <li key={key} onClick={() => setCurrentModule(key)} style={{ 
                                padding: '12px 15px', borderRadius: '8px', cursor: 'pointer', marginBottom: '5px',
                                background: currentModule === key ? 'rgba(139,92,246,0.1)' : 'transparent',
                                color: currentModule === key ? '#8b5cf6' : '#94a3b8',
                                borderLeft: currentModule === key ? '3px solid #8b5cf6' : '3px solid transparent'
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

export default NetworkApp;
