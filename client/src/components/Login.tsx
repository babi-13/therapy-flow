import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Leaf, ArrowRight, Eye, EyeOff } from 'lucide-react';

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = document.getElementById('email') as HTMLInputElement;
    if (emailInput && emailInput.value) {
      localStorage.setItem('mindfree_user', emailInput.value);
    }
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: '20%', left: '10%', width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle, var(--lavender-200), transparent 70%)',
          filter: 'blur(60px)', opacity: 0.5,
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', right: '10%', width: 450, height: 450,
          borderRadius: '50%', background: 'radial-gradient(circle, var(--sage-200), transparent 70%)',
          filter: 'blur(70px)', opacity: 0.4,
        }} />
      </div>

      <motion.div className="glass" style={{
        padding: '48px 40px', width: '100%', maxWidth: 440,
        position: 'relative', zIndex: 2,
      }}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.4 }}
            style={{
              width: 64, height: 64, borderRadius: '50%', marginBottom: 20,
              background: 'linear-gradient(135deg, var(--sage-300), var(--sage-400))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 25px rgba(122,171,122,0.3)',
            }}
          >
            <Leaf size={28} style={{ color: 'white' }} />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={isLogin ? 'login' : 'signup'} style={{ textAlign: 'center' }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}
            >
              <h2 style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: 6, color: 'var(--text-primary)' }}>
                {isLogin ? 'Welcome back' : 'Join Therapy Flow'}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 0 }}>
                {isLogin ? 'Your peaceful space awaits you' : 'Begin your wellness journey today'}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AnimatePresence>
            {!isLogin && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden', position: 'relative' }}
              >
                <User size={18} style={{
                  position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--text-muted)', zIndex: 1,
                }} />
                <input className="input" type="text" placeholder="Full Name" required />
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{
              position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--text-muted)', zIndex: 1,
            }} />
            <input id="email" className="input" type="email" placeholder="Email address" required />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{
              position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--text-muted)', zIndex: 1,
            }} />
            <input className="input" type={showPw ? 'text' : 'password'} placeholder="Password" required
              style={{ paddingRight: 48 }}
            />
            <button type="button" onClick={() => setShowPw(!showPw)} style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)',
              padding: 4, display: 'flex',
            }}>
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {isLogin && (
            <div style={{ textAlign: 'right' }}>
              <button type="button" style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--sage-400)', fontSize: '0.82rem', fontWeight: 600, fontFamily: 'var(--font)',
              }}>
                Forgot password?
              </button>
            </div>
          )}

          <motion.button type="submit" className="btn btn-primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            style={{ padding: '16px', fontSize: '1rem', width: '100%', marginTop: 8 }}
          >
            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
          </motion.button>
        </form>

        <div style={{
          marginTop: 28, textAlign: 'center', paddingTop: 24,
          borderTop: '1px solid rgba(0,0,0,0.06)',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: 0 }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => setIsLogin(!isLogin)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--sage-400)', fontWeight: 700, marginLeft: 6,
              fontFamily: 'var(--font)', fontSize: '0.88rem',
            }}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
