import React, { useState } from 'react';

const RoutingLab = () => {
    // Subnet Calculator State
    const [calcIp, setCalcIp] = useState('192.168.1.10');
    const [calcMask, setCalcMask] = useState(24);
    
    // Routing Table State
    const [routingTable] = useState([
        { prefix: '128.96.40.0', mask: 24, nextHop: 'Interface 0' },
        { prefix: '128.96.40.0', mask: 25, nextHop: 'Interface 1' },
        { prefix: '128.96.41.0', mask: 24, nextHop: 'R2' },
        { prefix: '0.0.0.0', mask: 0, nextHop: 'Default Gateway (R3)' }
    ]);
    
    const [targetIp, setTargetIp] = useState('128.96.40.130');
    const [matchingIndex, setMatchingIndex] = useState(-1);
    const [simulating, setSimulating] = useState(false);
    const [compareBits, setCompareBits] = useState(null); // { tableBits, targetBits, matchLen }

    const ipToBinary = (ip) => {
        return ip.split('.').map(octet => parseInt(octet).toString(2).padStart(8, '0')).join('.');
    };

    const runLPM = async () => {
        setSimulating(true);
        setMatchingIndex(-1);
        setCompareBits(null);
        
        const targetBin = ipToBinary(targetIp).replace(/\./g, '');
        let bestMatchIdx = -1;
        let maxMask = -1;

        for (let i = 0; i < routingTable.length; i++) {
            const entry = routingTable[i];
            const entryBin = ipToBinary(entry.prefix).replace(/\./g, '');
            const maskLen = entry.mask;
            
            // Visual feedback
            setMatchingIndex(i);
            setCompareBits({
                table: entryBin.substring(0, 32),
                target: targetBin,
                len: maskLen
            });
            await new Promise(r => setTimeout(r, 1000));

            const match = entryBin.substring(0, maskLen) === targetBin.substring(0, maskLen);
            
            if (match && maskLen > maxMask) {
                maxMask = maskLen;
                bestMatchIdx = i;
            }
        }

        setMatchingIndex(bestMatchIdx);
        setSimulating(false);
    };

    return (
        <div className="ds-blueprint-module animate-fade-in">
            <div className="blueprint-card">
                <div className="blueprint-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ width: '12px', height: '12px', background: '#3b82f6', borderRadius: '50%', boxShadow: '0 0 10px #3b82f6' }}></div>
                        <h3>IP 路由与子网实验室 (Route-X)</h3>
                    </div>
                    <div className="badge">NETWORK LAYER // LPM ALGO</div>
                </div>

                <div className="blueprint-content" style={{ display: 'flex', gap: '30px' }}>
                    
                    {/* Left Panel: Routing Table & LPM */}
                    <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>核心路由表 // ROUTING_TABLE</h4>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.85rem' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#64748b' }}>
                                        <th style={{ padding: '10px' }}>NETWORK_PREFIX / MASK</th>
                                        <th style={{ padding: '10px' }}>NEXT_HOP</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {routingTable.map((entry, i) => (
                                        <tr key={i} style={{ 
                                            background: matchingIndex === i ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                                            borderBottom: '1px solid rgba(255,255,255,0.02)',
                                            transition: 'all 0.3s',
                                            color: matchingIndex === i ? '#3b82f6' : '#94a3b8'
                                        }}>
                                            <td style={{ padding: '12px' }}>{entry.prefix} / {entry.mask}</td>
                                            <td style={{ padding: '12px' }}>{entry.nextHop}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* LPM Simulator */}
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px' }}>查表转发模拟 // FORWARDING_PROCESS</h4>
                            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                <input 
                                    value={targetIp} onChange={e => setTargetIp(e.target.value)}
                                    placeholder="Target IP..."
                                    style={{ flex: 1, background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '10px', borderRadius: '6px' }}
                                />
                                <button className="btn-glow" onClick={runLPM} disabled={simulating} style={{ margin: 0 }}>最长前缀匹配</button>
                            </div>

                            {compareBits && (
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.75rem' }}>
                                    <div style={{ marginBottom: '10px' }}>
                                        <span style={{ color: '#64748b' }}>TABLE_PREFIX: </span>
                                        <span style={{ color: '#fff' }}>{compareBits.table.substring(0, compareBits.len)}</span>
                                        <span style={{ color: '#1e293b' }}>{compareBits.table.substring(compareBits.len)}</span>
                                    </div>
                                    <div style={{ marginBottom: '10px' }}>
                                        <span style={{ color: '#64748b' }}>TARGET_IP: </span>
                                        <span style={{ color: compareBits.table.substring(0, compareBits.len) === compareBits.target.substring(0, compareBits.len) ? '#10b981' : '#ef4444' }}>
                                            {compareBits.target.substring(0, compareBits.len)}
                                        </span>
                                        <span style={{ color: '#475569' }}>{compareBits.target.substring(compareBits.len)}</span>
                                    </div>
                                    <div style={{ color: '#3b82f6', borderTop: '1px solid #334155', paddingTop: '10px', marginTop: '10px' }}>
                                        STATUS: {compareBits.table.substring(0, compareBits.len) === compareBits.target.substring(0, compareBits.len) ? 'MATCH_FOUND' : 'NO_MATCH'}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Subnet Calc */}
                    <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div className="glass-card" style={{ padding: '25px' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '20px', letterSpacing: '1px' }}>子网计算器 // SUBNET_CALC</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: '#64748b', display: 'block', marginBottom: '5px' }}>IP ADDRESS</label>
                                    <input value={calcIp} onChange={e => setCalcIp(e.target.value)} style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.7rem', color: '#64748b', display: 'block', marginBottom: '5px' }}>MASK (CIDR)</label>
                                    <input type="number" value={calcMask} onChange={e => setCalcMask(e.target.value)} style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px' }} />
                                </div>
                                
                                <div style={{ marginTop: '10px', padding: '15px', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                                    <div style={{ marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.7rem', color: '#64748b' }}>NETWORK: </span>
                                        <span style={{ color: '#fff', fontSize: '0.85rem' }}>{calcIp.split('.').slice(0,3).join('.')}.0</span>
                                    </div>
                                    <div style={{ marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.7rem', color: '#64748b' }}>MASK: </span>
                                        <span style={{ color: '#fff', fontSize: '0.85rem' }}>255.255.255.0</span>
                                    </div>
                                    <div>
                                        <span style={{ fontSize: '0.7rem', color: '#64748b' }}>HOST_RANGE: </span>
                                        <span style={{ color: '#10b981', fontSize: '0.85rem' }}>.1 ~ .254</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: '25px', flex: 1, color: '#94a3b8', fontSize: '0.8rem', lineHeight: '1.6' }}>
                            <h4 style={{ color: '#475569', fontSize: '0.7rem', marginBottom: '15px' }}>408 知识重点</h4>
                            <p>
                                <strong style={{ color: '#3b82f6' }}>最长前缀匹配 (LPM)：</strong> 当路由表中有多个匹配项时，选择子网掩码最长的项，因为它的目标网络更具体。
                            </p>
                            <p style={{ marginTop: '15px' }}>
                                <strong style={{ color: '#3b82f6' }}>默认路由：</strong> 即 0.0.0.0/0，掩码长度为 0，匹配任何目标，作为最后兜底。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoutingLab;
