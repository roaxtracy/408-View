import React from 'react';

const Placeholder = ({ title }) => {
    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <h3>{title} 实验室</h3>
                    <div className="badge">UNDER CONSTRUCTION</div>
                </div>
                <div className="blueprint-content" style={{ textAlign: 'center', padding: '100px 20px' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🚧</div>
                    <h2 style={{ color: '#00e5ff', letterSpacing: '2px' }}>{title} 模块正在建设中</h2>
                    <p style={{ color: '#94a3b8', marginTop: '10px' }}>
                        此模块的数据结构与算法可视化正在按 408 大纲进行高精度建模...
                    </p>
                    <div style={{ 
                        marginTop: '40px', 
                        display: 'inline-block',
                        padding: '15px 30px', 
                        border: '1px solid rgba(0, 229, 255, 0.3)',
                        borderRadius: '4px',
                        background: 'rgba(0, 229, 255, 0.05)',
                        color: '#00e5ff',
                        fontFamily: 'Share Tech Mono, monospace'
                    }}>
                        STATUS: INITIALIZING_ALGORITHM_ENGINE...
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Placeholder;
