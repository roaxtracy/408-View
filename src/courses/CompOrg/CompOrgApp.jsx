import React, { useState } from 'react';
import DataRep from './components/DataRep';
import DatapathLab from './components/Datapath';
import IOLab from './components/IO';
import MemoryLab from './components/Memory';
import PipelineLab from './components/Pipeline';
import InstructionFormatLab from './components/InstructionFormat';
import AIAssistantLab from './components/AIAssistant';
import BusArbiterLab from './components/BusArbiter';
import AddressingModesLab from './components/AddressingModes';

const Dashboard = ({ onNavigate, onExit }) => (
    <div className="module-content active animate-fade-in">

        <div className="hero-card glass-card" style={{ padding: '40px', borderRadius: '16px', marginBottom: '32px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(0,229,255,0.1), rgba(179,0,255,0.1))', border: '1px solid var(--glass-border)' }}>
            <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', textShadow: '0 0 20px var(--primary)', marginBottom: '16px' }}>探索计算机底层之美</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>408 交互式系统核心可视化实验室。极致性能，无限扩展。</p>
        </div>
        <div className="grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s', border: '1px solid rgba(0, 229, 255, 0.3)', boxShadow: '0 0 20px rgba(0, 229, 255, 0.1)' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>✨</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>Gemini AI 导师</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>接入智能知识库，解答 408 疑问，解析复杂原理题。</p>
                <button className="btn-primary" style={{ width: '100%', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', border: 'none' }} onClick={() => onNavigate('ai')}>进入对话</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🔢</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--primary)' }}>数据表示</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>IEEE 754 浮点数、定点数 ALU 补码运算与标志位。</p>
                <button className="btn-primary" style={{ width: '100%' }} onClick={() => onNavigate('data-rep')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>📝</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--secondary)' }}>指令格式与汇编</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>MIPS R/I/J 型指令格式解析，32位机器码实时汇编器。</p>
                <button className="btn-primary" style={{ width: '100%', background: 'var(--secondary)', borderColor: 'var(--secondary)' }} onClick={() => onNavigate('format')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎯</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--accent-gold)' }}>寻址方式</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>立即、直接、间接、寄存器变址等 EA 计算与访存演示。</p>
                <button className="btn-primary" style={{ width: '100%', background: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', color: '#000' }} onClick={() => onNavigate('addressing')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🧠</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--accent-cyan)' }}>存储体系</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>Cache 映射硬件阵列、虚存 VA 到 PA 地址转换。</p>
                <button className="btn-primary" style={{ width: '100%', background: 'var(--accent-cyan)', borderColor: 'var(--accent-cyan)', color: '#000' }} onClick={() => onNavigate('memory')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🛤️</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--accent-gold)' }}>CPU 数据通路</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>单周期 CPU 指令执行动态光效数据通路模拟。</p>
                <button className="btn-primary" style={{ width: '100%', background: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', color: '#000' }} onClick={() => onNavigate('datapath')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>⚡</div>
                <h3 style={{ marginBottom: '8px', color: '#ff7b00' }}>流水线与冒险</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>5 段流水线指令执行、Data Forwarding 旁路前推。</p>
                <button className="btn-primary" style={{ width: '100%', background: '#ff7b00', borderColor: '#ff7b00', color: '#000' }} onClick={() => onNavigate('pipeline')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🚌</div>
                <h3 style={{ marginBottom: '8px', color: '#8b9bb4' }}>总线与 DMA</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>链式/轮询/独立请求总线仲裁、DMA 周期窃取直传。</p>
                <button className="btn-primary" style={{ width: '100%', background: '#8b9bb4', borderColor: '#8b9bb4', color: '#000' }} onClick={() => onNavigate('bus')}>进入实验室</button>
            </div>
            <div className="stat-card glass-card" style={{ padding: '24px', borderRadius: '12px', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="card-icon" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🔌</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--accent-rose)' }}>I/O 与中断</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', minHeight: '45px' }}>硬件关中断、压栈保护现场与恢复现场模拟。</p>
                <button className="btn-primary" style={{ width: '100%', background: 'var(--accent-rose)', borderColor: 'var(--accent-rose)' }} onClick={() => onNavigate('io')}>进入实验室</button>
            </div>
        </div>
    </div>
);

const CompOrgApp = ({ onExit }) => {
    const [currentModule, setCurrentModule] = useState('dashboard');

    const modules = {
        'dashboard': { title: '终端概览 (Dashboard)', component: <Dashboard onNavigate={setCurrentModule} onExit={onExit} />, icon: '📊' },
        'ai': { title: 'AI 导师 (Gemini)', component: <AIAssistantLab />, icon: '✨' },
        'data-rep': { title: '数据表示 (Data Rep)', component: <DataRep />, icon: '🔢' },
        'format': { title: '指令格式 (ISA)', component: <InstructionFormatLab />, icon: '📝' },
        'addressing': { title: '寻址方式 (Addressing)', component: <AddressingModesLab />, icon: '🎯' },
        'memory': { title: '存储体系 (Memory)', component: <MemoryLab />, icon: '🧠' },
        'datapath': { title: '数据通路 (Datapath)', component: <DatapathLab />, icon: '🛤️' },
        'pipeline': { title: '流水线冒险 (Pipeline)', component: <PipelineLab />, icon: '⚡' },
        'bus': { title: '总线仲裁 (Bus & DMA)', component: <BusArbiterLab />, icon: '🚌' },
        'io': { title: 'I/O 中断 (I/O & Interrupt)', component: <IOLab />, icon: '🔌' }
    };

    return (
        <div className="app-container comporg-theme">
            {/* HUD Corners from previous design */}
            <svg className="hud-corner top-left" viewBox="0 0 100 100"><path d="M0,100 L0,0 L100,0" fill="none" stroke="var(--primary)" strokeWidth="2" /></svg>
            <svg className="hud-corner top-right" viewBox="0 0 100 100"><path d="M0,0 L100,0 L100,100" fill="none" stroke="var(--primary)" strokeWidth="2" /></svg>
            <svg className="hud-corner bottom-left" viewBox="0 0 100 100"><path d="M0,0 L0,100 L100,100" fill="none" stroke="var(--primary)" strokeWidth="2" /></svg>
            <svg className="hud-corner bottom-right" viewBox="0 0 100 100"><path d="M100,0 L100,100 L0,100" fill="none" stroke="var(--primary)" strokeWidth="2" /></svg>



            <div style={{ display: 'flex', flex: 1, gap: '20px', marginTop: '20px', height: 'calc(100vh - 120px)' }}>
                {/* Sidebar Navigation */}
                <aside className="sidebar glass-panel animate-slide-in">
                    <button
                        onClick={onExit}
                        style={{
                            width: '100%', padding: '12px', background: 'rgba(255,42,95,0.1)', border: '1px solid var(--accent-rose)',
                            color: 'var(--accent-rose)', borderRadius: '8px', marginBottom: '20px', cursor: 'pointer', transition: 'all 0.3s',
                            fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }}
                    >
                        <span>⏏</span> 返回 408 大厅
                    </button>
                    <h3 style={{ color: 'var(--text-muted)', marginBottom: '15px', fontSize: '0.9rem', letterSpacing: '1px' }}>MODULES</h3>
                    <ul className="nav-links">
                        {Object.keys(modules).map(key => (
                            <li
                                key={key}
                                className={`nav-item ${currentModule === key ? 'active' : ''}`}
                                onClick={() => setCurrentModule(key)}
                            >
                                <span style={{ marginRight: '10px' }}>{modules[key].icon}</span>
                                {modules[key].title}
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Main Content Area */}
                <main className="main-content glass-panel" style={{ overflowY: 'auto', position: 'relative' }}>
                    {modules[currentModule].component}
                </main>
            </div>
        </div>
    );
};

export default CompOrgApp;
