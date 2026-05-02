import React, { useState } from 'react';

// Simplified MIPS Assembler
const assemble = (instruction) => {
    const parts = instruction.trim().toUpperCase().replace(/,/g, ' ').split(/\s+/);
    const op = parts[0];
    
    // Default empty state
    let type = '';
    let fields = {};
    let machineCodeBin = '0'.repeat(32);
    let machineCodeHex = '00000000';
    let error = null;

    try {
        if (op === 'ADD' || op === 'SUB' || op === 'AND' || op === 'OR') {
            type = 'R';
            // Format: OP rd, rs, rt
            const rd = parseInt(parts[1].replace('R', ''));
            const rs = parseInt(parts[2].replace('R', ''));
            const rt = parseInt(parts[3].replace('R', ''));
            
            const functMap = { 'ADD': 32, 'SUB': 34, 'AND': 36, 'OR': 37 };
            
            fields = {
                opcode: { val: 0, bits: 6 },
                rs: { val: rs, bits: 5 },
                rt: { val: rt, bits: 5 },
                rd: { val: rd, bits: 5 },
                shamt: { val: 0, bits: 5 },
                funct: { val: functMap[op], bits: 6 }
            };
        } else if (op === 'LW' || op === 'SW' || op === 'ADDI') {
            type = 'I';
            // Format: LW rt, offset(rs)  OR ADDI rt, rs, imm
            let rt, rs, imm;
            if (op === 'ADDI') {
                rt = parseInt(parts[1].replace('R', ''));
                rs = parseInt(parts[2].replace('R', ''));
                imm = parseInt(parts[3]);
            } else {
                rt = parseInt(parts[1].replace('R', ''));
                // parse offset(rs) e.g., 100(R2)
                const memMatch = parts[2].match(/(\d+)\(R(\d+)\)/);
                if (memMatch) {
                    imm = parseInt(memMatch[1]);
                    rs = parseInt(memMatch[2]);
                } else {
                    throw new Error("格式错误，应为: LW R1, 100(R2)");
                }
            }

            const opMap = { 'LW': 35, 'SW': 43, 'ADDI': 8 };
            fields = {
                opcode: { val: opMap[op], bits: 6 },
                rs: { val: rs, bits: 5 },
                rt: { val: rt, bits: 5 },
                imm: { val: imm, bits: 16 }
            };
        } else if (op === 'J' || op === 'JAL') {
            type = 'J';
            // Format: J target
            const target = parseInt(parts[1]);
            const opMap = { 'J': 2, 'JAL': 3 };
            fields = {
                opcode: { val: opMap[op], bits: 6 },
                address: { val: target, bits: 26 }
            };
        } else if (op !== '') {
            error = "不支持的指令类型";
        }
    } catch (e) {
        error = "语法错误，请检查寄存器或立即数格式。";
    }

    if (type && !error) {
        let binStr = '';
        if (type === 'R') {
            binStr = fields.opcode.val.toString(2).padStart(6, '0') +
                     fields.rs.val.toString(2).padStart(5, '0') +
                     fields.rt.val.toString(2).padStart(5, '0') +
                     fields.rd.val.toString(2).padStart(5, '0') +
                     fields.shamt.val.toString(2).padStart(5, '0') +
                     fields.funct.val.toString(2).padStart(6, '0');
        } else if (type === 'I') {
            // handle negative imm for 16 bit
            let immBin = fields.imm.val >= 0 ? fields.imm.val.toString(2).padStart(16, '0') : (~Math.abs(fields.imm.val) + 1 & 0xFFFF).toString(2).padStart(16, '0');
            binStr = fields.opcode.val.toString(2).padStart(6, '0') +
                     fields.rs.val.toString(2).padStart(5, '0') +
                     fields.rt.val.toString(2).padStart(5, '0') +
                     immBin;
        } else if (type === 'J') {
            binStr = fields.opcode.val.toString(2).padStart(6, '0') +
                     fields.address.val.toString(2).padStart(26, '0');
        }
        machineCodeBin = binStr;
        machineCodeHex = parseInt(binStr, 2).toString(16).padStart(8, '0').toUpperCase();
    }

    return { type, fields, machineCodeBin, machineCodeHex, error };
};

const InstructionFormatLab = () => {
    const [asm, setAsm] = useState('ADD R1, R2, R3');
    
    const { type, fields, machineCodeBin, machineCodeHex, error } = assemble(asm);

    const presetInstructions = [
        'ADD R1, R2, R3',
        'SUB R8, R9, R10',
        'LW R4, 100(R5)',
        'SW R6, 200(R7)',
        'ADDI R1, R2, -10',
        'J 1024'
    ];

    const getColors = (fieldName) => {
        const colors = {
            opcode: 'var(--accent-rose)',
            rs: 'var(--primary)',
            rt: 'var(--accent-cyan)',
            rd: 'var(--accent-gold)',
            shamt: '#8b9bb4',
            funct: 'var(--secondary)',
            imm: 'var(--accent-gold)',
            address: 'var(--accent-cyan)'
        };
        return colors[fieldName] || '#fff';
    };

    return (
        <div className="lab-module animate-fade-in">
            <div className="card glass-card" style={{ padding: '30px' }}>
                <h3 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>指令格式与汇编 (MIPS Instruction Format)</h3>
                <p className="description" style={{ marginBottom: '24px' }}>
                    探索汇编指令如何被翻译为 32 位机器码。这是 408 考试中计算题的核心基础。输入 MIPS 汇编指令，观察其对应的 <b>R型、I型、J型</b> 切片。
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px', marginBottom: '30px' }}>
                    <div className="editor-section">
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>汇编代码 (Assembly Code)</label>
                        <input 
                            type="text" 
                            value={asm} 
                            onChange={(e) => setAsm(e.target.value)}
                            style={{ 
                                background: 'rgba(0,0,0,0.5)', border: `1px solid ${error ? 'var(--accent-rose)' : 'var(--primary)'}`, 
                                color: 'white', padding: '16px', borderRadius: '8px', fontFamily: "'Share Tech Mono', monospace", 
                                fontSize: '1.5rem', width: '100%', outline: 'none', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)' 
                            }}
                        />
                        {error && <div style={{ color: 'var(--accent-rose)', marginTop: '8px', fontSize: '0.9rem' }}>!! {error}</div>}
                    </div>

                    <div className="presets-section">
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>快速预设 (Presets)</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {presetInstructions.map(cmd => (
                                <button 
                                    key={cmd} 
                                    className="btn-outline" 
                                    style={{ padding: '6px 12px', fontSize: '0.8rem', background: asm === cmd ? 'rgba(255,255,255,0.1)' : 'transparent' }}
                                    onClick={() => setAsm(cmd)}
                                >
                                    {cmd}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {type && !error && (
                    <div className="encoding-visualizer glass-card" style={{ padding: '24px', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
                            <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem' }}>
                                指令解析: <span style={{ color: 'var(--accent-gold)' }}>{type}-Type</span>
                            </h4>
                            <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '1.5rem', color: 'var(--primary)' }}>
                                0x{machineCodeHex}
                            </div>
                        </div>

                        {/* Fields Visualizer */}
                        <div style={{ display: 'flex', gap: '4px', height: '100px', marginBottom: '20px' }}>
                            {Object.entries(fields).map(([name, field]) => {
                                const widthPct = (field.bits / 32) * 100;
                                const color = getColors(name);
                                
                                return (
                                    <div key={name} style={{
                                        width: `${widthPct}%`,
                                        background: `linear-gradient(180deg, ${color}22 0%, ${color}44 100%)`,
                                        border: `1px solid ${color}`,
                                        borderRadius: '4px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', position: 'absolute', top: '4px' }}>{field.bits} bits</div>
                                        <div style={{ color: color, fontWeight: 'bold', fontSize: '1.1rem', marginTop: '10px' }}>{name.toUpperCase()}</div>
                                        <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '1.2rem', color: '#fff' }}>{field.val}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Binary String Visualizer */}
                        <div style={{ 
                            background: 'rgba(0,0,0,0.5)', padding: '16px', borderRadius: '8px', 
                            display: 'flex', justifyContent: 'center', fontFamily: "'Share Tech Mono', monospace",
                            fontSize: '1.4rem', letterSpacing: '2px'
                        }}>
                            {Object.entries(fields).map(([name, field], idx) => {
                                // Extract the bits from the full bin string
                                // We need to calculate offset
                                let prevBits = 0;
                                Object.values(fields).slice(0, idx).forEach(f => prevBits += f.bits);
                                const bits = machineCodeBin.substring(prevBits, prevBits + field.bits);
                                
                                return (
                                    <span key={`bin-${name}`} style={{ color: getColors(name), margin: '0 4px', textShadow: `0 0 10px ${getColors(name)}88` }}>
                                        {bits}
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InstructionFormatLab;
