import React, { useState } from 'react';

const CacheSimulator = () => {
    const [address, setAddress] = useState('0A1F');
    const [mapping, setMapping] = useState('direct');

    const hexToBin = (hex) => parseInt(hex || '0', 16).toString(2).padStart(16, '0');
    const binAddress = hexToBin(address);

    let tag = '', index = '', offset = '';
    let indexDec = 0;
    
    if (mapping === 'direct') {
        tag = binAddress.substring(0, 7);
        index = binAddress.substring(7, 12); // 5 bits = 32 lines
        offset = binAddress.substring(12, 16);
        indexDec = parseInt(index, 2);
    } else if (mapping === 'full') {
        tag = binAddress.substring(0, 12);
        offset = binAddress.substring(12, 16);
    } else if (mapping === 'set2') {
        tag = binAddress.substring(0, 8);
        index = binAddress.substring(8, 12); // 4 bits = 16 sets
        offset = binAddress.substring(12, 16);
        indexDec = parseInt(index, 2);
    }

    // Generate dummy cache lines for visual
    const numLines = mapping === 'full' ? 8 : (mapping === 'set2' ? 16 : 32);
    const visibleLines = Math.min(numLines, 8); // Just show a few for visual clarity

    return (
        <div className="cache-simulator animate-fade-in">
            <div className="control-panel" style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>16位物理地址 (Hex)</label>
                    <input 
                        type="text" 
                        value={address} 
                        onChange={(e) => setAddress(e.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 4).toUpperCase())}
                        style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid var(--primary)', color: 'white', padding: '8px', borderRadius: '4px', fontFamily: 'monospace', fontSize: '1.2rem', width: '100px', textAlign: 'center' }}
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>映射方式 (Mapping)</label>
                    <select 
                        value={mapping} 
                        onChange={(e) => setMapping(e.target.value)}
                        style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', padding: '8px', borderRadius: '4px' }}
                    >
                        <option value="direct">直接映射 (Direct) - 32 行</option>
                        <option value="set2">2路组相联 (2-Way) - 16 组</option>
                        <option value="full">全相联 (Fully Associative)</option>
                    </select>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div className="address-breakdown glass-card" style={{ padding: '20px', textAlign: 'center', borderRadius: '12px' }}>
                    <h4 style={{ color: 'var(--secondary)', marginBottom: '16px' }}>地址切割解析 (Address Splitting)</h4>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                        <div style={{ background: 'rgba(248, 81, 73, 0.2)', border: '1px solid var(--accent-rose)', padding: '16px', borderRadius: '8px', flex: 1 }}>
                            <div style={{ color: 'var(--accent-rose)', fontSize: '0.9rem', marginBottom: '8px' }}>Tag (标记)</div>
                            <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '1.2rem', letterSpacing: '1px' }}>{tag || '-'}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{tag.length} bits</div>
                        </div>

                        {index && (
                            <div style={{ background: 'rgba(57, 211, 83, 0.2)', border: '1px solid var(--accent-cyan)', padding: '16px', borderRadius: '8px', flex: 1 }}>
                                <div style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem', marginBottom: '8px' }}>Index (索引)</div>
                                <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '1.2rem', letterSpacing: '1px' }}>{index}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{index.length} bits (Line {indexDec})</div>
                            </div>
                        )}

                        <div style={{ background: 'rgba(88, 166, 255, 0.2)', border: '1px solid var(--primary)', padding: '16px', borderRadius: '8px', flex: 1 }}>
                            <div style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '8px' }}>Offset (块内偏移)</div>
                            <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '1.2rem', letterSpacing: '1px' }}>{offset}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{offset.length} bits</div>
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '20px', textAlign: 'left', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        <p>▶ <b>Tag</b>：主存块的唯一标识，存入 Cache 时需比对。</p>
                        {index && <p>▶ <b>Index</b>：地址对齐，决定该数据<b>只能</b>被装入 Cache 的第 <b>{indexDec}</b> {mapping === 'set2' ? '组' : '行'}。</p>}
                        {!index && <p>▶ <b>全相联</b>：无需 Index，数据可以装入 Cache 的<b>任意一行</b>。</p>}
                    </div>
                </div>

                <div className="cache-array-visual glass-card" style={{ padding: '20px', borderRadius: '12px' }}>
                    <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '16px' }}>Cache 阵列模拟探测 (Cache Array)</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto', paddingRight: '10px' }}>
                        {[...Array(visibleLines)].map((_, i) => {
                            const isHit = mapping !== 'full' && i === (indexDec % visibleLines); // simplify visual logic
                            return (
                                <div key={i} style={{
                                    display: 'flex',
                                    border: isHit ? '2px solid var(--accent-cyan)' : '1px solid var(--glass-border)',
                                    background: isHit ? 'rgba(57, 211, 83, 0.1)' : 'rgba(0,0,0,0.3)',
                                    padding: '8px 12px',
                                    borderRadius: '6px',
                                    fontFamily: "'Share Tech Mono', monospace",
                                    fontSize: '0.9rem',
                                    alignItems: 'center',
                                    transition: 'all 0.3s',
                                    boxShadow: isHit ? '0 0 15px rgba(57, 211, 83, 0.3)' : 'none'
                                }}>
                                    <span style={{ width: '60px', color: 'var(--text-muted)' }}>
                                        {mapping === 'set2' ? `Set ${i}` : `Line ${i}`}
                                    </span>
                                    <span style={{ width: '40px', color: isHit ? 'var(--accent-cyan)' : 'var(--text-muted)', textAlign: 'center' }}>V=1</span>
                                    <span style={{ flex: 1, textAlign: 'center', color: isHit ? 'var(--accent-rose)' : 'var(--text-muted)', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                                        {isHit ? `Tag: ${tag}` : 'Tag: 000...'}
                                    </span>
                                    <span style={{ width: '100px', textAlign: 'right', color: 'var(--primary)' }}>[Data Block]</span>
                                </div>
                            )
                        })}
                        {numLines > visibleLines && <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>... 共 {numLines} 行 ...</div>}
                    </div>
                </div>
            </div>
        </div>
    );
};

const VirtualMemory = () => {
    const [va, setVa] = useState('2A3F');
    const [activePage, setActivePage] = useState(null);
    const [isFault, setIsFault] = useState(false);
    
    // Page Table (VPN -> PFN)
    const pt = [
        { vpn: '0', valid: 1, pfn: '1' },
        { vpn: '1', valid: 0, pfn: '-' },
        { vpn: '2', valid: 1, pfn: '5' },
        { vpn: '3', valid: 0, pfn: '-' },
    ];

    const vpn = va.charAt(0);
    const vpo = va.substring(1);

    const handleTranslate = () => {
        setActivePage(parseInt(vpn, 16));
        const entry = pt.find(p => p.vpn === vpn);
        if (!entry || entry.valid === 0) {
            setIsFault(true);
        } else {
            setIsFault(false);
        }
    };

    return (
        <div className="vm-simulator animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="vm-controls glass-card" style={{ padding: '20px', borderRadius: '12px' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end', marginBottom: '24px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>虚拟地址 (Virtual Address)</label>
                        <div style={{ display: 'flex' }}>
                            <input 
                                type="text" 
                                value={va} 
                                onChange={(e) => setVa(e.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 4).toUpperCase())}
                                style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid var(--secondary)', color: 'white', padding: '8px', borderRadius: '4px 0 0 4px', fontFamily: 'monospace', fontSize: '1.2rem', width: '100px', textAlign: 'center' }}
                            />
                            <button className="btn-primary" style={{ background: 'var(--secondary)', borderColor: 'var(--secondary)', borderRadius: '0 4px 4px 0' }} onClick={handleTranslate}>
                                翻译 (MMU)
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
                    <div style={{ background: 'rgba(179, 0, 255, 0.2)', border: '1px solid var(--secondary)', padding: '12px', borderRadius: '6px', flex: 1 }}>
                        <div style={{ color: 'var(--secondary)', fontSize: '0.8rem' }}>虚拟页号 (VPN)</div>
                        <div style={{ fontFamily: 'monospace', fontSize: '1.5rem' }}>{vpn}</div>
                    </div>
                    <div style={{ background: 'rgba(0, 240, 255, 0.2)', border: '1px solid var(--accent-cyan)', padding: '12px', borderRadius: '6px', flex: 2 }}>
                        <div style={{ color: 'var(--accent-cyan)', fontSize: '0.8rem' }}>页内偏移 (VPO)</div>
                        <div style={{ fontFamily: 'monospace', fontSize: '1.5rem' }}>{vpo}</div>
                    </div>
                </div>

                {activePage !== null && (
                    <div className={`status-box ${isFault ? 'error pulse' : 'success'}`} style={{ 
                        padding: '16px', borderRadius: '8px', 
                        background: isFault ? 'rgba(255, 42, 95, 0.2)' : 'rgba(57, 211, 83, 0.2)',
                        border: `1px solid ${isFault ? 'var(--accent-rose)' : 'var(--accent-cyan)'}`
                    }}>
                        <h4 style={{ color: isFault ? 'var(--accent-rose)' : 'var(--accent-cyan)', marginBottom: '8px' }}>
                            {isFault ? '!! 缺页异常 (Page Fault) !!' : '页表命中 (TLB/PT Hit)'}
                        </h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                            {isFault 
                                ? `页表项 PT[${vpn}] 的 Valid 位为 0。触发缺页中断，操作系统接管，准备从磁盘调入页面。` 
                                : `物理页框号 (PFN) 为 ${pt.find(p=>p.vpn===vpn)?.pfn}。生成物理地址: PA = PFN + VPO = ${pt.find(p=>p.vpn===vpn)?.pfn}${vpo}`
                            }
                        </p>
                    </div>
                )}
            </div>

            <div className="pt-visualizer glass-card" style={{ padding: '20px', borderRadius: '12px' }}>
                <h4 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>页表 (Page Table) - 内存中</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '60px 60px 1fr', gap: '8px', color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0 12px' }}>
                        <span>VPN</span>
                        <span>Valid</span>
                        <span>PFN (物理页框)</span>
                    </div>
                    {pt.map((p, i) => {
                        const isActive = activePage === parseInt(p.vpn, 16);
                        return (
                            <div key={i} style={{ 
                                display: 'grid', gridTemplateColumns: '60px 60px 1fr', gap: '8px',
                                background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.3)',
                                border: isActive ? `2px solid ${p.valid ? 'var(--accent-cyan)' : 'var(--accent-rose)'}` : '1px solid var(--glass-border)',
                                padding: '12px',
                                borderRadius: '6px',
                                fontFamily: "'Share Tech Mono', monospace",
                                transition: 'all 0.3s'
                            }}>
                                <span style={{ color: 'var(--secondary)' }}>{p.vpn}</span>
                                <span style={{ color: p.valid ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>{p.valid}</span>
                                <span style={{ color: 'var(--primary)' }}>{p.pfn}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default function MemoryLab() {
    const [tab, setTab] = useState('cache');

    return (
        <div className="lab-module animate-fade-in">
            <div className="card glass-card" style={{ padding: '30px' }}>
                <div className="module-tabs" style={{ marginBottom: '24px' }}>
                    <button className={`tab-btn ${tab === 'cache' ? 'active' : ''}`} onClick={() => setTab('cache')}>Cache 映射与结构</button>
                    <button className={`tab-btn ${tab === 'vm' ? 'active' : ''}`} onClick={() => setTab('vm')}>虚拟存储器与页表 (VA→PA)</button>
                </div>
                
                {tab === 'cache' ? (
                    <>
                        <h3 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>Cache 映射地址切割与阵列查找</h3>
                        <p className="description" style={{ marginBottom: '24px' }}>直观展示 CPU 生成的主存地址如何被拆分为 Tag (标记)、Index (索引) 和 Offset (块内偏移)，并在下方模拟 Cache 阵列的硬件电路比对过程。</p>
                        <CacheSimulator />
                    </>
                ) : (
                    <>
                        <h3 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>虚拟存储器地址翻译与缺页异常</h3>
                        <p className="description" style={{ marginBottom: '24px' }}>模拟 MMU (内存管理单元) 的工作过程。输入虚拟地址，观察如何通过查询页表 (Page Table) 获取物理地址，以及如何判定 <b>Valid=0</b> 从而触发缺页中断。</p>
                        <VirtualMemory />
                    </>
                )}
            </div>
        </div>
    );
}
