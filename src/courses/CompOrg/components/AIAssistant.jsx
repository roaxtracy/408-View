import React, { useState, useEffect, useRef } from 'react';

const AIAssistantLab = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { 
            id: 1, 
            sender: 'ai', 
            text: '你好！我是接入系统的 Gemini AI 核心。你可以向我询问任何关于 408 计算机组成原理的问题，比如：“什么是组相联映射？”、“解释一下流水线的数据冒险” 或者 “IEEE 754 怎么算极值？”' 
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input.trim();
        setInput('');
        
        // Add user message
        setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userMsg }]);
        setIsTyping(true);

        // Simulate network delay and AI processing
        setTimeout(() => {
            const response = generateAIResponse(userMsg);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: response }]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Simulated Knowledge Base for 408 Topics
    const generateAIResponse = (query) => {
        const q = query.toLowerCase();
        
        if (q.includes('cache') || q.includes('映射') || q.includes('相联')) {
            return `关于 **Cache 映射**，这是常考的难点：
1. **直接映射**：主存块只能放入一个特定的 Cache 行。计算公式：\`Cache行号 = 主存块号 % Cache总行数\`。容易发生冲突。
2. **全相联映射**：主存块可以放入 Cache 的任意一行。空间利用率高，但查找速度慢，因为需要并行比较所有的 Tag。
3. **组相联映射**：两者的折中。主存块可以放入特定的一“组”内的任意一行。
💡 *建议你回到「存储体系」模块，尝试输入一个物理地址，看看系统是怎么自动把它切割成 Tag 和 Index 的！*`;
        }
        
        if (q.includes('冒险') || q.includes('流水线') || q.includes('冲突')) {
            return `**流水线冒险 (Pipeline Hazards)** 主要分为三种：
- **结构冒险**：多个指令同时争用同一个硬件资源（比如同时访问存储器）。解决方法通常是指令和数据 Cache 分离。
- **数据冒险**：后面指令需要前面指令的结果（RAW 写后读最常见）。解决方法：**数据旁路 (Forwarding)** 或插入暂停气泡 (Stall)。
- **控制冒险**：分支指令改变了 PC 值，导致流水线取错了指令。
💡 *你可以去「流水线与冒险」模块点一下自动运行，观察金色边框，那就是 Data Forwarding 技术正在解决数据冒险！*`;
        }

        if (q.includes('浮点数') || q.includes('ieee') || q.includes('754')) {
            return `**IEEE 754 单精度浮点数 (32位)** 的结构是：
- 1 位符号位 (S)
- 8 位阶码 (E)，采用 **移码表示，偏移量为 127**。真实的指数是 E - 127。
- 23 位尾数 (M)，隐藏了最高位的 1，实际精度是 24 位。
⚠️ 注意特殊值：如果阶码全为1且尾数全为0，表示无穷大 (Infinity)；如果阶码全为1且尾数不为0，表示非数 (NaN)。`;
        }

        if (q.includes('中断') || q.includes('io') || q.includes('保护现场')) {
            return `**中断机制**的生命周期非常严谨：
1. **中断请求**：外部设备发出 INTR。
2. **中断响应**：CPU 在指令执行周期结束时检查。
3. **中断隐指令**：这是硬件自动完成的！包括**关中断 (IF=0)**、保存断点 (PC 压栈)、寻找中断服务程序入口 (ISR)。
4. **执行 ISR**：软件完成，先保护现场 (通用寄存器压栈)，再处理中断请求。
5. **恢复现场并开中断**：最后执行 IRET 指令返回。`;
        }

        if (q.includes('定点数') || q.includes('补码') || q.includes('溢出')) {
            return `**补码加减法与溢出判断 (OF)**：
计算机中定点数都是用补码运算的。减法 \`A - B\` 会被转化为 \`A + (~B + 1)\`。
溢出的判断通常用双符号位法或者进位法：**OF = 最高有效位进位 ⊕ 符号位进位**。如果正数加正数得到负数，或者负负得正，就是溢出了。`;
        }

        return `这个问题很有深度！作为 408 可视化系统的 AI 助理，我建议你可以结合左侧的互动实验室来理解这个概念。
如果你有具体关于 **流水线、Cache、定点数、IEEE754、或者中断** 的题目，可以直接发给我帮你解析！`;
    };

    return (
        <div className="lab-module animate-fade-in">
            <div className="card glass-card" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
                {/* Header */}
                <div style={{ padding: '20px 30px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ 
                        width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', boxShadow: '0 0 20px rgba(0, 229, 255, 0.4)'
                    }}>✨</div>
                    <div>
                        <h3 style={{ margin: 0, color: 'var(--text-main)' }}>Gemini AI 智能导师</h3>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Powered by Gemini Core 3.0</p>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="chat-area" style={{ flex: 1, overflowY: 'auto', padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {messages.map(msg => (
                        <div key={msg.id} style={{ 
                            display: 'flex', 
                            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' 
                        }}>
                            <div style={{
                                maxWidth: '75%',
                                padding: '16px 20px',
                                borderRadius: msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                                background: msg.sender === 'user' ? 'rgba(0, 229, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                                border: msg.sender === 'user' ? '1px solid rgba(0, 229, 255, 0.3)' : '1px solid var(--glass-border)',
                                color: 'var(--text-main)',
                                lineHeight: '1.6',
                                fontSize: '0.95rem'
                            }}>
                                {/* Render simple markdown (bold) */}
                                {msg.text.split('\n').map((line, i) => (
                                    <div key={i} dangerouslySetInnerHTML={{
                                        __html: line.replace(/\*\*(.*?)\*\*/g, '<b style="color:var(--primary)">$1</b>').replace(/`(.*?)`/g, '<code style="background:rgba(0,0,0,0.3);padding:2px 6px;border-radius:4px;color:var(--accent-gold)">$1</code>')
                                    }} />
                                ))}
                            </div>
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                            <div style={{ padding: '16px 20px', borderRadius: '20px 20px 20px 4px', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', gap: '8px' }}>
                                <div className="typing-dot"></div><div className="typing-dot" style={{animationDelay: '0.2s'}}></div><div className="typing-dot" style={{animationDelay: '0.4s'}}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div style={{ padding: '20px 30px', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)' }}>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <input 
                            type="text" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="询问关于 408 的任何考点，例如：Cache 全相联映射怎么算？"
                            style={{ 
                                flex: 1, background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', 
                                padding: '16px 24px', borderRadius: '30px', color: '#fff', fontSize: '1rem', outline: 'none',
                                transition: 'all 0.3s'
                            }}
                            onFocus={(e) => e.target.style.border = '1px solid var(--primary)'}
                            onBlur={(e) => e.target.style.border = '1px solid var(--glass-border)'}
                        />
                        <button 
                            className="btn-primary" 
                            onClick={handleSend}
                            disabled={!input.trim() || isTyping}
                            style={{ borderRadius: '30px', padding: '0 30px', fontWeight: 'bold' }}
                        >
                            发送 (Send)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistantLab;
