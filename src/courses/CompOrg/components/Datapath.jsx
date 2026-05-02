import React, { useState } from 'react';

// Instruction configurations: defines which control signals and paths are active
const instructions = {
    'ADD (R-Type)': {
        desc: '寄存器加法: Rs + Rt -> Rd',
        activeComps: ['pc', 'imem', 'regfile', 'alu', 'cu'],
        activePaths: ['pc-imem', 'imem-cu', 'imem-reg', 'reg-alu-a', 'reg-alu-b', 'alu-mux', 'mux-reg-write'],
        controls: { RegWrite: 1, ALUSrc: 0, MemWrite: 0, MemRead: 0, MemToReg: 0, Branch: 0 }
    },
    'LW (Load Word)': {
        desc: '访存读取: Mem[Rs + offset] -> Rt',
        activeComps: ['pc', 'imem', 'regfile', 'alu', 'dmem', 'cu', 'sign-ext'],
        activePaths: ['pc-imem', 'imem-cu', 'imem-reg', 'imem-ext', 'ext-alu', 'reg-alu-a', 'alu-dmem', 'dmem-mux', 'mux-reg-write'],
        controls: { RegWrite: 1, ALUSrc: 1, MemWrite: 0, MemRead: 1, MemToReg: 1, Branch: 0 }
    },
    'SW (Store Word)': {
        desc: '访存写入: Rt -> Mem[Rs + offset]',
        activeComps: ['pc', 'imem', 'regfile', 'alu', 'dmem', 'cu', 'sign-ext'],
        activePaths: ['pc-imem', 'imem-cu', 'imem-reg', 'imem-ext', 'ext-alu', 'reg-alu-a', 'reg-dmem-data', 'alu-dmem'],
        controls: { RegWrite: 0, ALUSrc: 1, MemWrite: 1, MemRead: 0, MemToReg: 'X', Branch: 0 }
    },
    'BEQ (Branch Equal)': {
        desc: '条件分支: if (Rs == Rt) PC = PC + offset',
        activeComps: ['pc', 'imem', 'regfile', 'alu', 'cu', 'sign-ext', 'branch-adder'],
        activePaths: ['pc-imem', 'imem-cu', 'imem-reg', 'reg-alu-a', 'reg-alu-b', 'imem-ext', 'ext-adder', 'pc-adder', 'adder-pc-mux', 'alu-zero-branch'],
        controls: { RegWrite: 0, ALUSrc: 0, MemWrite: 0, MemRead: 0, MemToReg: 'X', Branch: 1 }
    }
};

const Datapath = () => {
    const [currentInstr, setCurrentInstr] = useState('ADD (R-Type)');
    
    const instrData = instructions[currentInstr];
    const { activeComps, activePaths, controls } = instrData;

    // Helper to check if a component is active
    const isAct = (id) => activeComps.includes(id) ? 'active-comp' : '';
    const isPath = (id) => activePaths.includes(id) ? 'active-path' : 'inactive-path';

    return (
        <div className="datapath-module">
            <div className="control-panel-grid">
                <div className="instr-selector">
                    <label>选择当前执行的指令：</label>
                    <div className="btn-group">
                        {Object.keys(instructions).map(name => (
                            <button 
                                key={name}
                                className={`btn-outline ${currentInstr === name ? 'selected' : ''}`}
                                onClick={() => setCurrentInstr(name)}
                            >
                                {name.split(' ')[0]}
                            </button>
                        ))}
                    </div>
                    <p className="instr-desc">{instrData.desc}</p>
                </div>
                
                <div className="control-signals">
                    <h4>CU (Control Unit) 信号输出</h4>
                    <div className="signals-grid">
                        {Object.entries(controls).map(([sig, val]) => (
                            <div key={sig} className={`signal-badge ${val === 1 ? 'sig-high' : val === 0 ? 'sig-low' : 'sig-x'}`}>
                                <span className="sig-name">{sig}</span>
                                <span className="sig-val">{val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="datapath-diagram">
                {/* SVG for connections (Wires) */}
                <svg className="wiring-layer" viewBox="0 0 1000 500">
                    <defs>
                        <linearGradient id="flowGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.2" />
                            <stop offset="50%" stopColor="var(--primary)" stopOpacity="1" />
                            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.2" />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                    
                    {/* PC to IMEM */}
                    <path className={`wire ${isPath('pc-imem')}`} d="M 120 250 L 180 250" />
                    
                    {/* IMEM to CU */}
                    <path className={`wire ${isPath('imem-cu')}`} d="M 280 200 L 280 100 L 450 100" />
                    
                    {/* IMEM to RegFile */}
                    <path className={`wire ${isPath('imem-reg')}`} d="M 280 250 L 400 250" />
                    
                    {/* IMEM to Sign Ext */}
                    <path className={`wire ${isPath('imem-ext')}`} d="M 280 320 L 350 320 L 350 400 L 400 400" />
                    
                    {/* Reg to ALU A */}
                    <path className={`wire ${isPath('reg-alu-a')}`} d="M 520 230 L 600 230" />
                    
                    {/* Reg to ALU B (Direct or via MUX) */}
                    <path className={`wire ${isPath('reg-alu-b')}`} d="M 520 280 L 600 280" />
                    
                    {/* Sign Ext to ALU */}
                    <path className={`wire ${isPath('ext-alu')}`} d="M 480 400 L 560 400 L 560 290 L 600 290" />
                    
                    {/* Reg Data to DMEM */}
                    <path className={`wire ${isPath('reg-dmem-data')}`} d="M 520 280 L 550 280 L 550 450 L 750 450 L 750 320" />
                    
                    {/* ALU to DMEM Addr */}
                    <path className={`wire ${isPath('alu-dmem')}`} d="M 680 250 L 720 250" />
                    
                    {/* ALU to Reg WriteBack MUX */}
                    <path className={`wire ${isPath('alu-mux')}`} d="M 680 250 L 850 250 L 850 150 L 460 150 L 460 200" />
                    
                    {/* DMEM to Reg WriteBack MUX */}
                    <path className={`wire ${isPath('dmem-mux')}`} d="M 820 250 L 850 250 L 850 150 L 460 150 L 460 200" />
                </svg>

                {/* Hardware Components (HTML placed over SVG) */}
                <div className={`hw-block pc-block ${isAct('pc')}`} style={{left: '40px', top: '210px'}}>
                    <div className="hw-name">PC</div>
                </div>
                
                <div className={`hw-block mem-block ${isAct('imem')}`} style={{left: '180px', top: '150px'}}>
                    <div className="hw-name">Instr Mem<br/><span style={{fontSize:'0.7em'}}>指令存储器</span></div>
                </div>
                
                <div className={`hw-block ctrl-block ${isAct('cu')}`} style={{left: '450px', top: '60px'}}>
                    <div className="hw-name">Control Unit</div>
                </div>
                
                <div className={`hw-block reg-block ${isAct('regfile')}`} style={{left: '400px', top: '200px'}}>
                    <div className="hw-name">Registers<br/><span style={{fontSize:'0.7em'}}>寄存器堆</span></div>
                </div>

                <div className={`hw-block ext-block ${isAct('sign-ext')}`} style={{left: '400px', top: '380px'}}>
                    <div className="hw-name">Sign Ext<br/><span style={{fontSize:'0.7em'}}>符号扩展</span></div>
                </div>
                
                {/* ALU Shape using clip-path in CSS */}
                <div className={`hw-block alu-shape ${isAct('alu')}`} style={{left: '600px', top: '200px'}}>
                    <div className="hw-name" style={{lineHeight: '100px'}}>ALU</div>
                </div>
                
                <div className={`hw-block mem-block ${isAct('dmem')}`} style={{left: '720px', top: '180px', height: '140px'}}>
                    <div className="hw-name">Data Mem<br/><span style={{fontSize:'0.7em'}}>数据存储器</span></div>
                </div>
            </div>
        </div>
    );
};

export default function DatapathLab() {
    return (
        <div className="lab-module">
            <div className="card glass-card">
                <h3>单周期 CPU 数据通路与控制 (Datapath & Control)</h3>
                <p className="description">
                    🌟 <b>408 究极王炸考点</b>：观察不同指令执行时，CPU 内部哪些数据通路被激活，以及控制单元（CU）如何发射正确的电平信号来控制多路选择器 (MUX) 和读写使能位。
                </p>
                <Datapath />
            </div>
        </div>
    );
}
