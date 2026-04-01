import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Leaf, CheckCircle, ArrowRight, Home, Sparkles } from 'lucide-react';

const questions = [
  { id: 1, text: "How often have you felt overwhelmed lately?", emoji: "😰", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: 2, text: "How would you rate your sleep quality?", emoji: "😴", options: ["Very Poor", "Poor", "Average", "Good", "Excellent"] },
  { id: 3, text: "Have you experienced sudden panic or anxiety?", emoji: "💓", options: ["Not at all", "A little", "Moderately", "Quite a bit", "Extremely"] },
  { id: 4, text: "How often is it difficult to relax?", emoji: "🧘", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: 5, text: "Do you feel disconnected from yourself?", emoji: "🌫️", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: 6, text: "How is your appetite compared to normal?", emoji: "🍽️", options: ["Much less", "Less", "Same", "More", "Much more"] },
  { id: 7, text: "Do you struggle with focusing?", emoji: "🎯", options: ["Not at all", "A little", "Moderately", "Quite a bit", "Extremely"] },
  { id: 8, text: "How are your overall energy levels?", emoji: "⚡", options: ["Very Low", "Low", "Average", "High", "Very High"] },
  { id: 9, text: "Have you lost interest in things you enjoy?", emoji: "🎨", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: 10, text: "How often do you practice self-care?", emoji: "🌿", options: ["Never", "Rarely", "Sometimes", "Often", "Daily"] },
];

const Quiz: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (idx: number) => {
    const next = [...answers, idx];
    setAnswers(next);
    if (step < questions.length - 1) setStep(step + 1);
    else setDone(true);
  };

  const total = answers.reduce((a, b) => a + b, 0);
  const level = total < 14 ? 'good' : total < 28 ? 'mild' : 'elevated';
  const meta: Record<string, { label: string; color: string; summary: string; suggestion: string; therapy: string }> = {
    good: {
      label: '🌿 Good', color: 'var(--sage-400)',
      summary: 'You appear to be in a healthy mental space.',
      suggestion: 'Continue practicing gratitude and stay active. Mindful journaling can deepen your self-awareness.',
      therapy: 'Maintenance & Preventive Wellness',
    },
    mild: {
      label: '🌤️ Mild Concern', color: 'var(--lavender-400)',
      summary: 'You may be experiencing mild stress or anxious tendencies.',
      suggestion: 'Try a 10-minute guided meditation daily. Our AI companion is available whenever you feel uneasy.',
      therapy: 'Cognitive Behavioral Therapy (CBT)',
    },
    elevated: {
      label: '🌧️ Elevated Stress', color: 'var(--rose-400)',
      summary: 'Your responses suggest moderate-to-high stress levels.',
      suggestion: 'We strongly recommend connecting with a licensed therapist. You can also use our AI support anytime.',
      therapy: 'Professional Counseling + CBT',
    },
  };

  const progress = ((step + (done ? 1 : 0)) / questions.length) * 100;
  const result = meta[level];

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: '40px 20px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: '10%', right: '5%', width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle, var(--lavender-200), transparent 70%)',
          filter: 'blur(60px)', opacity: 0.4,
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', left: '5%', width: 500, height: 500,
          borderRadius: '50%', background: 'radial-gradient(circle, var(--sage-200), transparent 70%)',
          filter: 'blur(70px)', opacity: 0.3,
        }} />
      </div>

      {/* Back button */}
      <motion.button className="btn btn-ghost" onClick={() => navigate('/')}
        style={{ position: 'absolute', top: 24, left: 24, zIndex: 10, gap: 6 }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      >
        <Home size={18} /> Home
      </motion.button>

      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 580 }}>
        {!done ? (
          <motion.div className="glass" style={{ padding: '40px 36px' }}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          >
            {/* Progress */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                  Question {step + 1} of {questions.length}
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--sage-400)' }}>
                  {Math.round(progress)}%
                </span>
              </div>
              <div style={{
                height: 6, background: 'var(--sage-50)', borderRadius: 'var(--radius-full)', overflow: 'hidden',
              }}>
                <motion.div
                  style={{ height: '100%', background: 'linear-gradient(90deg, var(--sage-300), var(--sage-400))', borderRadius: 'var(--radius-full)' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div key={step}
                initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                exit={{ x: -40, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <div style={{ fontSize: '2.2rem', marginBottom: 12 }}>{questions[step].emoji}</div>
                <h2 style={{
                  fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)',
                  marginBottom: 28, lineHeight: 1.35,
                }}>
                  {questions[step].text}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {questions[step].options.map((opt, i) => (
                    <motion.button key={i}
                      onClick={() => handleAnswer(i)}
                      whileHover={{ scale: 1.02, x: 4 }} whileTap={{ scale: 0.98 }}
                      style={{
                        padding: '14px 20px', borderRadius: 'var(--radius-md)',
                        border: '2px solid var(--sage-100)', background: 'white',
                        textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font)',
                        fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-primary)',
                        transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: 12,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--sage-300)';
                        e.currentTarget.style.background = 'var(--sage-50)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--sage-100)';
                        e.currentTarget.style.background = 'white';
                      }}
                    >
                      <span style={{
                        width: 28, height: 28, borderRadius: '50%', display: 'flex',
                        alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem',
                        fontWeight: 700, background: 'var(--sage-50)', color: 'var(--sage-400)',
                        flexShrink: 0,
                      }}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : (
          /* ---- Results ---- */
          <motion.div className="glass" style={{ padding: '48px 36px', textAlign: 'center' }}
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}>
              <CheckCircle size={56} style={{ color: result.color, marginBottom: 16 }} />
            </motion.div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>Assessment Complete</h2>
            <div style={{
              display: 'inline-block', padding: '6px 16px', borderRadius: 'var(--radius-full)',
              background: `${result.color}18`, color: result.color, fontSize: '0.85rem',
              fontWeight: 700, marginBottom: 24,
            }}>
              {result.label}
            </div>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.7 }}>
              {result.summary}
            </p>
            <div style={{
              background: 'var(--sage-50)', borderRadius: 'var(--radius-md)', padding: '20px 24px',
              marginBottom: 24, textAlign: 'left', border: '1px solid var(--sage-100)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Sparkles size={16} style={{ color: 'var(--sage-400)' }} />
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Personalized Suggestion</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.6 }}>{result.suggestion}</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 0 }}>
                <strong>Recommended:</strong> {result.therapy}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.button className="btn btn-primary" onClick={() => navigate('/login')}
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                Save Results & Sign Up <ArrowRight size={16} />
              </motion.button>
              <motion.button className="btn btn-outline" onClick={() => navigate('/')}
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                Back Home
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
