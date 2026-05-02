import React, { useState } from 'react';

const IEEE754 = () => {
    // ... [rest of IEEE754 logic]
    const [sign, setSign] = useState(0);
    const [exponent, setExponent] = useState(Array(8).fill(0));
    const [mantissa, setMantissa] = useState(Array(23).fill(0));

    const toggleSign = () => setSign(s => s ^ 1);
    const toggleExp = (idx) => { const n = [...exponent]; n[idx] ^= 1; setExponent(n); };
    const toggleMantissa = (idx) => { const n = [...mantissa]; n[idx] ^= 1; setMantissa(n); };

    const expVal = parseInt(exponent.join(''), 2);
    const realExp = expVal - 127;
    let mantissaVal = 0;
    mantissa.forEach((b, i) => { if (b) mantissaVal += Math.pow(2, -(i + 1)); });

    let result = 0; let type = 'Normalized (规格化)';
    if (expVal === 255) {
        if (mantissaVal === 0) { result = sign ? '-Infinity' : '+Infinity'; type = 'Infinity (无穷大)'; }
        else { result = 'NaN'; type = 'Not a Number (非数)'; }
    } else if (expVal === 0) {
        if (mantissaVal === 0) { result = sign ? '-0' : '+0'; type = 'Zero (零)'; }
        else { result = Math.pow(-1, sign) * mantissaVal * Math.pow(2, -126); type = 'Denormalized (非规格化)'; }
    } else {
        result = Math.pow(-1, sign) * (1 + mantissaVal) * Math.pow(2, realExp);
    }

    return (
        <div className="ieee-visualizer animate-fade-in">
            <div className="bit-groups">
                <div className="bit-group sign">
                    <label>Sign (1位)</label>
                    <div className="bits"><div className={`bit-box ${sign ? 'active' : ''}`} onClick={toggleSign}>{sign}</div></div>
                </div>
                <div className="bit-group exponent">
                    <label>Exponent (8位, 移码127)</label>
                    <div className="bits">
                        {exponent.map((b, i) => <div key={i} className={`bit-box ${b ? 'active' : ''}`} onClick={() => toggleExp(i)}>{b}</div>)}
                    </div>
                </div>
                <div className="bit-group mantissa">
                    <label>Mantissa (23位)</label>
                    <div className="bits" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(32px, 1fr))' }}>
                        {mantissa.map((b, i) => <div key={i} className={`bit-box ${b ? 'active' : ''}`} onClick={() => toggleMantissa(i)}>{b}</div>)}
                    </div>
                </div>
            </div>
            <div className="calculation-panel mt-20">
                <div className="formula">Value = (-1)<sup>S</sup> × (1.M) × 2<sup>E-127</sup></div>
                <div className="result-display">
                    <div className="result-item">
                        <span className="label">十进制真实值 (Decimal)</span>
                        <span className="value">{typeof result === 'number' ? result.toExponential(6) : result}</span>
                    </div>
                    <div className="result-item">
                        <span className="label">状态 (State)</span>
                        <span className="value" style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>{type}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const FixedPointALU = () => {
    const [opA, setOpA] = useState(Array(8).fill(0));
    const [opB, setOpB] = useState(Array(8).fill(0));
    const [isSub, setIsSub] = useState(false);

    const toggleA = (idx) => { const n = [...opA]; n[idx] ^= 1; setOpA(n); };
    const toggleB = (idx) => { const n = [...opB]; n[idx] ^= 1; setOpB(n); };

    // ALU Logic for 8-bit Two's Complement
    const valA = parseInt(opA.join(''), 2);
    let origB = parseInt(opB.join(''), 2);
    
    // Effective B going into the adder
    let effectiveB = isSub ? ((~origB & 0xFF) + 1) : origB;

    const sum = valA + effectiveB;
    const resBits = (sum & 0xFF).toString(2).padStart(8, '0').split('').map(Number);
    
    const signA = opA[0];
    const signB = (effectiveB >> 7) & 1; // Correctly get MSB of the effective operand
    const signR = resBits[0];

    // Flags
    const CF = (sum >> 8) & 1; // Carry out from MSB
    const OF = (signA === signB) && (signR !== signA) ? 1 : 0; // Overflow
    const SF = signR; // Sign flag
    const ZF = (sum & 0xFF) === 0 ? 1 : 0; // Zero flag

    return (
        <div className="fixed-alu-visualizer animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
            <div className="alu-inputs">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h4 style={{ color: 'var(--text-main)' }}>操作数输入 (8-bit 补码)</h4>
                    <button 
                        className="btn-primary" 
                        style={{ background: isSub ? 'var(--accent-rose)' : 'var(--primary)', borderColor: isSub ? 'var(--accent-rose)' : 'var(--primary)' }}
                        onClick={() => setIsSub(!isSub)}
                    >
                        切换指令: {isSub ? 'SUB (-)' : 'ADD (+)'}
                    </button>
                </div>

                <div className="bit-group" style={{ marginBottom: '20px' }}>
                    <label>Operand A</label>
                    <div className="bits" style={{ display: 'flex', gap: '8px' }}>
                        {opA.map((b, i) => <div key={`a-${i}`} className={`bit-box ${b ? 'active' : ''}`} onClick={() => toggleA(i)}>{b}</div>)}
                    </div>
                </div>

                <div className="bit-group">
                    <label>Operand B</label>
                    <div className="bits" style={{ display: 'flex', gap: '8px' }}>
                        {opB.map((b, i) => <div key={`b-${i}`} className={`bit-box ${b ? 'active' : ''}`} onClick={() => toggleB(i)}>{b}</div>)}
                    </div>
                    {isSub && <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginTop: '8px' }}>*减法模式下，ALU 实际将对 B 求补 (~B+1) = {effectiveB.toString(2).padStart(8, '0')}</div>}
                </div>

                <div className="alu-result-line" style={{ borderTop: '2px solid var(--glass-border)', marginTop: '20px', paddingTop: '20px' }}>
                    <label style={{ color: OF ? 'var(--accent-rose)' : 'var(--primary)' }}>
                        Result (ALU Out) {OF ? ' [!! 溢出 !!]' : ''}
                    </label>
                    <div className="bits" style={{ display: 'flex', gap: '8px' }}>
                        {resBits.map((b, i) => (
                            <div key={`r-${i}`} className={`bit-box read-only ${b ? 'active' : ''} ${OF && i === 0 ? 'error pulse' : ''}`}>
                                {b}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="alu-flags card glass-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '20px' }}>
                <h4 style={{ color: 'var(--secondary)', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>标志位 (Condition Codes)</h4>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)' }}>OF (Overflow/溢出)</span>
                    <span className={`flag-val ${OF ? 'flag-on error' : ''}`}>{OF}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>OF = Cn ⊕ Cn-1 (正正得负 / 负负得正)</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)' }}>SF (Sign/符号)</span>
                    <span className={`flag-val ${SF ? 'flag-on' : ''}`}>{SF}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>最高位 (MSB) 的副本</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)' }}>ZF (Zero/零)</span>
                    <span className={`flag-val ${ZF ? 'flag-on' : ''}`}>{ZF}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>结果所有位全为 0 时置 1</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)' }}>CF (Carry/进位借位)</span>
                    <span className={`flag-val ${CF ? 'flag-on' : ''}`}>{CF}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>最高位产生的进位或借位</div>
            </div>
        </div>
    );
};

export default function DataRep() {
    const [tab, setTab] = useState('ieee');

    return (
        <div className="lab-module">
            <div className="card glass-card">
                <div className="module-tabs">
                    <button className={`tab-btn ${tab === 'ieee' ? 'active' : ''}`} onClick={() => setTab('ieee')}>IEEE 754 浮点数</button>
                    <button className={`tab-btn ${tab === 'fixed' ? 'active' : ''}`} onClick={() => setTab('fixed')}>定点数 ALU 运算 (补码)</button>
                </div>
                
                {tab === 'ieee' ? (
                    <>
                        <h3>单精度浮点数 (32位)</h3>
                        <p className="description">点击拨码开关，实时观察二进制位如何影响浮点数的真值。408 核心考点：阶码 127 偏移、隐藏的尾数 1、以及极值判定。</p>
                        <IEEE754 />
                    </>
                ) : (
                    <>
                        <h3>定点数补码加减法 ALU (8位)</h3>
                        <p className="description">硬核模拟 CPU 中的算术逻辑单元 (ALU)。随意更改操作数并切换 ADD/SUB，系统将自动使用两步法计算结果，并严格生成 <b>OF, SF, ZF, CF</b> 四大条件码标志位。</p>
                        <FixedPointALU />
                    </>
                )}
            </div>
        </div>
    );
}
