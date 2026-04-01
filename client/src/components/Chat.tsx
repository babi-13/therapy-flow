import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Loader2, Smile } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Welcome to your safe space. I'm Therapy Flow AI — here to listen and support you. How are you feeling today? 🌿", sender: 'ai', timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const send = async () => {
    if (!input.trim()) return;
    const text = input;
    setMessages(p => [...p, { id: Date.now(), text, sender: 'user', timestamp: new Date() }]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages(p => [...p, { id: Date.now() + 1, text: data.reply, sender: 'ai', timestamp: new Date() }]);
    } catch {
      setMessages(p => [...p, {
        id: Date.now() + 1,
        text: "I'm having trouble connecting right now, but I'm still here for you. Please try again shortly. 💛",
        sender: 'ai', timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const ts = (d: Date) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', height: 580,
      borderRadius: 'var(--radius-xl)', overflow: 'hidden',
      background: 'white', boxShadow: 'var(--shadow-xl)',
      border: '1px solid rgba(0,0,0,0.05)',
    }}>
      {/* Header */}
      <div style={{
        padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 14,
        background: 'linear-gradient(135deg, var(--sage-400), var(--sage-300))',
        color: 'white',
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: '50%', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)',
        }}>
          <Bot size={22} />
        </div>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 2 }}>Therapy Flow AI</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#a7f3d0' }} />
            <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>Always here for you • 24/7</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '24px 20px',
        display: 'flex', flexDirection: 'column', gap: 16,
        background: 'linear-gradient(180deg, #fafffe 0%, #f8f7ff 100%)',
      }}>
        <AnimatePresence>
          {messages.map(m => (
            <motion.div key={m.id}
              style={{ display: 'flex', justifyContent: m.sender === 'user' ? 'flex-end' : 'flex-start' }}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {m.sender === 'ai' && (
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginRight: 10,
                  background: 'linear-gradient(135deg, var(--sage-100), var(--sage-200))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--sage-500)', marginTop: 4,
                }}>
                  <Bot size={16} />
                </div>
              )}
              <div style={{
                maxWidth: '75%', padding: '14px 18px', lineHeight: 1.55,
                ...(m.sender === 'user' ? {
                  background: 'linear-gradient(135deg, var(--sage-400), var(--sage-300))',
                  color: 'white', borderRadius: '18px 18px 4px 18px',
                  boxShadow: '0 4px 12px rgba(122,171,122,0.25)',
                } : {
                  background: 'white', color: 'var(--text-primary)',
                  borderRadius: '18px 18px 18px 4px',
                  border: '1px solid rgba(0,0,0,0.06)',
                  boxShadow: 'var(--shadow-sm)',
                }),
              }}>
                <p style={{ fontSize: '0.9rem', marginBottom: 6 }}>{m.text}</p>
                <span style={{
                  fontSize: '0.65rem', display: 'block', textAlign: 'right',
                  opacity: m.sender === 'user' ? 0.7 : 0.4,
                }}>
                  {ts(m.timestamp)}
                </span>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div style={{ display: 'flex', alignItems: 'center', gap: 10 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, var(--sage-100), var(--sage-200))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--sage-500)',
              }}>
                <Bot size={16} />
              </div>
              <div style={{
                padding: '14px 20px', borderRadius: '18px 18px 18px 4px',
                background: 'white', border: '1px solid rgba(0,0,0,0.06)',
                display: 'flex', alignItems: 'center', gap: 8,
                boxShadow: 'var(--shadow-sm)',
              }}>
                <Loader2 size={14} style={{ animation: 'spin-slow 1s linear infinite', color: 'var(--sage-400)' }} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Thinking…</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: '14px 16px', background: 'white',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <button style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 6,
          color: 'var(--text-muted)', display: 'flex',
        }}>
          <Smile size={22} />
        </button>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Share what's on your mind…"
          style={{
            flex: 1, border: 'none', outline: 'none', fontFamily: 'var(--font)',
            fontSize: '0.92rem', padding: '12px 18px', borderRadius: 'var(--radius-full)',
            background: 'var(--sage-50)', color: 'var(--text-primary)',
          }}
        />
        <motion.button
          onClick={send} disabled={isTyping || !input.trim()}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
          style={{
            width: 44, height: 44, borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: input.trim() ? 'linear-gradient(135deg, var(--sage-400), var(--sage-300))' : 'var(--sage-100)',
            color: input.trim() ? 'white' : 'var(--sage-300)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: input.trim() ? '0 4px 12px rgba(122,171,122,0.3)' : 'none',
            transition: 'all 0.2s ease',
          }}
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
};

export default Chat;
