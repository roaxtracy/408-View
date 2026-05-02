import React, { useState } from 'react';

const steps = [
    {
        phase: 'DNS_RESOLVE',
        title: 'Step 1: DNS 域名解析',
        description: '浏览器首先查询本地 DNS 缓存。若未命中，向递归 DNS 解析器发送查询。解析器依次询问根服务器 → TLD 服务器 → 权威服务器，最终获得目标 IP。',
        actors: ['Browser (DNS Cache Miss)', 'Root DNS Server', 'TLD DNS (.com)', 'Authoritative DNS'],
        result: 'IP: 93.184.216.34',
        color: '#f59e0b',
        icon: '🔍'
    },
    {
        phase: 'TCP_CONNECT',
        title: 'Step 2: TCP 三次握手建立连接',
        description: '获得 IP 后，客户端向服务器发起 TCP 连接。依次交换 SYN → SYN-ACK → ACK 报文，建立全双工通信通道。',
        actors: ['Client: SYN (seq=x)', 'Server: SYN-ACK (seq=y, ack=x+1)', 'Client: ACK (ack=y+1)'],
        result: '连接状态: ESTABLISHED',
        color: '#8b5cf6',
        icon: '🤝'
    },
    {
        phase: 'TLS_HANDSHAKE',
        title: 'Step 3: TLS 握手 (HTTPS)',
        description: '对于 HTTPS，在 TCP 连接之上进行 TLS 握手。客户端发送 Hello，服务器返回证书，双方协商对称密钥（使用 ECDHE 密钥交换），建立加密通道。',
        actors: ['Client Hello (支持的密码套件)', 'Server Hello + 证书', '密钥交换 (ECDHE)', 'Finished (数据加密开始)'],
        result: '加密状态: TLS_1.3 ACTIVE',
        color: '#10b981',
        icon: '🔐'
    },
    {
        phase: 'HTTP_REQUEST',
        title: 'Step 4: HTTP 请求与响应',
        description: '客户端通过加密通道发送 HTTP GET 请求。服务器处理后返回 200 OK 响应，携带 HTML 内容。浏览器开始渲染页面。',
        actors: ['GET /index.html HTTP/1.1', 'Host: example.com', 'HTTP/1.1 200 OK', 'Content-Type: text/html'],
        result: '状态码: 200 OK // 内容加载完毕',
        color: '#3b82f6',
        icon: '📄'
    }
];

const DNSHTTPLab = () => {
    const [currentStep, setCurrentStep] = useState(-1);
    const [animating, setAnimating] = useState(false);

    const next = () => {
        if (currentStep < steps.length - 1 && !animating) {
            setAnimating(true);
            setTimeout(() => {
                setCurrentStep(prev => prev + 1);
                setAnimating(false);
            }, 300);
        }
    };

    const prev = () => {
        if (currentStep > 0) setCurrentStep(prev => prev - 1);
    };

    const currentData = steps[currentStep] || null;

    // DNS Recursive Query visualizer
    const [dnsQuery, setDnsQuery] = useState('');
    const [dnsResult, setDnsResult] = useState(null);
    const [dnsRunning, setDnsRunning] = useState(false);
    const [dnsSteps, setDnsSteps] = useState([]);

    const runDnsQuery = async () => {
        if (!dnsQuery) return;
        setDnsRunning(true);
        setDnsResult(null);
        setDnsSteps([]);

        const delay = (ms) => new Promise(r => setTimeout(r, ms));

        const parts = dnsQuery.split('.');
        const domain = parts[parts.length - 2];
        const tld = parts[parts.length - 1];

        await delay(600);
        setDnsSteps(prev => [...prev, { text: `查询根服务器 (.) → 获得 .${tld} TLD 的服务器地址`, ok: true }]);
        await delay(800);
        setDnsSteps(prev => [...prev, { text: `查询 .${tld} TLD 服务器 → 获得 ${domain}.${tld} 的权威服务器`, ok: true }]);
        await delay(800);
        setDnsSteps(prev => [...prev, { text: `查询权威 DNS 服务器 → 获得最终 A 记录`, ok: true }]);
        await delay(600);
        setDnsResult(`IP = 93.184.216.34 (TTL: 3600s)`);
        setDnsRunning(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#f59e0b', borderRadius: '50%', boxShadow: '0 0 10px #f59e0b' }}></div>
                        <h3>应用层协议实验室 (DNS / HTTP)</h3>
                    </div>
                    <div className="badge">APPLICATION LAYER // HTTP + DNS</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    
                    {/* Left: Step-through viewer */}
                    <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '30px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '25px' }}>HTTPS 访问全流程 // FULL_STACK_WALKTHROUGH</h4>
                            
                            {/* Timeline */}
                            <div style={{ display: 'flex', gap: '8px', marginBottom: '30px' }}>
                                {steps.map((s, i) => (
                                    <div key={i} onClick={() => setCurrentStep(i)} style={{ 
                                        flex: 1, height: '6px', borderRadius: '3px', cursor: 'pointer',
                                        background: i <= currentStep ? s.color : 'rgba(255,255,255,0.05)',
                                        transition: 'all 0.3s', border: currentStep === i ? `2px solid ${s.color}` : 'none',
                                        boxShadow: currentStep === i ? `0 0 8px ${s.color}` : 'none'
                                    }} />
                                ))}
                            </div>

                            {/* Step Display */}
                            {currentData ? (
                                <div style={{ animation: 'fadeIn 0.4s ease' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                                        <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: `${currentData.color}22`, border: `2px solid ${currentData.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                                            {currentData.icon}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 'bold', color: currentData.color, fontSize: '0.8rem', letterSpacing: '1px' }}>{currentData.phase}</div>
                                            <div style={{ fontSize: '1.1rem', color: '#fff', marginTop: '2px' }}>{currentData.title}</div>
                                        </div>
                                    </div>

                                    <p style={{ color: '#94a3b8', lineHeight: '1.7', marginBottom: '20px', fontSize: '0.9rem' }}>
                                        {currentData.description}
                                    </p>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                                        {currentData.actors.map((actor, i) => (
                                            <div key={i} style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.02)', border: `1px solid ${currentData.color}33`, borderRadius: '6px', color: '#e2e8f0', fontSize: '0.85rem', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <span style={{ color: currentData.color }}>▶</span>
                                                {actor}
                                            </div>
                                        ))}
                                    </div>

                                    <div style={{ padding: '12px 20px', background: `${currentData.color}11`, border: `1px solid ${currentData.color}`, borderRadius: '8px', color: currentData.color, fontWeight: 'bold', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                                        ✓ {currentData.result}
                                    </div>
                                </div>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '40px 0', color: '#334155' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🌐</div>
                                    <div>点击时间轴或按"下一步"开始演练</div>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
                                <button className="btn-outline" onClick={prev} disabled={currentStep <= 0} style={{ flex: 1 }}>← 上一步</button>
                                <button className="btn-glow" onClick={next} disabled={currentStep >= steps.length - 1} style={{ flex: 1, margin: 0 }}>下一步 →</button>
                            </div>
                        </div>
                    </div>

                    {/* Right: DNS Recursive Query tool */}
                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>DNS 递归查询模拟器</h4>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                                <input 
                                    value={dnsQuery} onChange={e => setDnsQuery(e.target.value)}
                                    placeholder="例: www.example.com"
                                    style={{ flex: 1, background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px', fontSize: '0.85rem' }}
                                />
                                <button className="btn-glow" onClick={runDnsQuery} disabled={dnsRunning} style={{ margin: 0, padding: '8px 15px', fontSize: '0.8rem' }}>查询</button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {dnsSteps.map((s, i) => (
                                    <div key={i} style={{ display: 'flex', gap: '10px', fontSize: '0.8rem', padding: '10px', background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '4px', color: '#94a3b8' }}>
                                        <span style={{ color: '#10b981', flexShrink: 0 }}>✓</span>
                                        {s.text}
                                    </div>
                                ))}
                                {dnsResult && (
                                    <div style={{ padding: '12px', background: 'rgba(16,185,129,0.1)', border: '1px solid #10b981', borderRadius: '6px', color: '#10b981', fontFamily: 'monospace', fontSize: '0.85rem', marginTop: '5px', fontWeight: 'bold' }}>
                                        ✓ {dnsResult}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: '25px', flex: 1 }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>408 高频考点</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8rem', color: '#94a3b8', lineHeight: '1.6' }}>
                                <div style={{ padding: '10px', border: '1px solid #1e293b', borderRadius: '6px' }}>
                                    <span style={{ color: '#f59e0b', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>DNS 递归查询 vs 迭代查询</span>
                                    递归查询由 DNS 服务器代劳查找全程；迭代查询由客户端逐步询问。
                                </div>
                                <div style={{ padding: '10px', border: '1px solid #1e293b', borderRadius: '6px' }}>
                                    <span style={{ color: '#8b5cf6', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>HTTP/1.1 vs HTTP/2</span>
                                    HTTP/2 支持多路复用（一个 TCP 连接并发多个流），减少队头阻塞。
                                </div>
                                <div style={{ padding: '10px', border: '1px solid #1e293b', borderRadius: '6px' }}>
                                    <span style={{ color: '#3b82f6', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>HTTPS 与 TLS</span>
                                    HTTPS = HTTP + TLS。TLS 在传输层之上，提供认证、加密与完整性保护。
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DNSHTTPLab;
