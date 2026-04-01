import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, ArrowRight, Shield, Sparkles, Brain, Heart, Calendar, MessageSquare } from 'lucide-react';
import './LandingPage.css';

/* ---- Interactive Canvas Background ---- */
const InteractiveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1000, y: -1000 });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove);

    // Particle setup
    const NUM = 80;
    interface Dot {
      x: number; y: number;
      vx: number; vy: number;
      r: number; baseX: number; baseY: number;
    }
    const dots: Dot[] = Array.from({ length: NUM }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 2 + Math.random() * 2,
      baseX: 0, baseY: 0,
    }));
    dots.forEach(d => { d.baseX = d.x; d.baseY = d.y; });

    const CONNECT_DIST = 130;
    const MOUSE_DIST = 120;
    const REPEL = 80;

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      for (const d of dots) {
        // repel from mouse
        const dx = d.x - mouse.current.x;
        const dy = d.y - mouse.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < REPEL) {
          const force = (REPEL - dist) / REPEL;
          d.vx += (dx / dist) * force * 1.5;
          d.vy += (dy / dist) * force * 1.5;
        }

        d.vx *= 0.98;
        d.vy *= 0.98;
        d.x += d.vx;
        d.y += d.vy;

        // keep in bounds
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        d.x = Math.max(0, Math.min(W, d.x));
        d.y = Math.max(0, Math.min(H, d.y));

        // dot
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
        ctx.fill();
      }

      // connect nearby dots
      for (let i = 0; i < NUM; i++) {
        for (let j = i + 1; j < NUM; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < CONNECT_DIST) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / CONNECT_DIST) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        // connect to mouse
        const mdx = dots[i].x - mouse.current.x;
        const mdy = dots[i].y - mouse.current.y;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < MOUSE_DIST) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(mouse.current.x, mouse.current.y);
          ctx.strokeStyle = `rgba(99, 130, 200, ${(1 - md / MOUSE_DIST) * 0.6})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="lp-canvas" />;
};

/* ---- Feature Card ---- */
const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="lp-feature-card">
    <div className="lp-feature-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

/* ---- Landing Page ---- */
const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const knowMoreRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleKnowMore = () => {
    knowMoreRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="lp-root">
      <InteractiveBackground />

      {/* ---- Nav ---- */}
      <nav className={`lp-nav${scrolled ? ' lp-nav-scrolled' : ''}`}>
        <div className="lp-logo">
          <Leaf size={22} />
          <span>Therapy Flow</span>
        </div>
        <div className="lp-nav-links">
          <button className="lp-btn-outline" onClick={() => navigate('/login')}>Log in</button>
        </div>
      </nav>

      {/* ---- Hero ---- */}
      <section className="lp-hero">
        <h1 className="lp-title">
          Find peace<br />
          <span className="lp-title-accent">within yourself</span>
        </h1>
        <p className="lp-subtitle">
          A calming space to understand your mind, track your emotions,
          and connect with compassionate support — anytime you need it.
        </p>
        <div className="lp-hero-btns">
          <button className="lp-btn-primary lp-btn-lg" onClick={() => navigate('/quiz')}>
            Get Started <ArrowRight size={18} />
          </button>
          <button className="lp-btn-glass lp-btn-lg" onClick={handleKnowMore}>
            Know More
          </button>
        </div>
      </section>

      {/* ---- Know More / Features Section ---- */}
      <section className="lp-features" ref={knowMoreRef}>
        <div className="lp-features-header">
          <h2>Everything you need to thrive</h2>
          <p>Therapy Flow combines intelligent AI, evidence-based therapy techniques, and compassionate human support into one seamless experience.</p>
        </div>

        <div className="lp-features-grid">
          <FeatureCard
            icon={<Brain size={28} />}
            title="AI-Powered Support"
            desc="Our empathetic AI companion is available 24/7, providing intelligent insights and emotionally aware responses whenever you need them."
          />
          <FeatureCard
            icon={<Shield size={28} />}
            title="Safe & Private"
            desc="End-to-end encryption protects every conversation. Your journey is uniquely yours — your data never leaves your control."
          />
          <FeatureCard
            icon={<Heart size={28} />}
            title="Mood Tracking"
            desc="Understand your emotional patterns over time with our intuitive mood tracker. Build awareness and celebrate your progress."
          />
          <FeatureCard
            icon={<Calendar size={28} />}
            title="Therapy Sessions"
            desc="Book private video or chat sessions with certified therapists. Flexible scheduling to fit around your life, not the other way around."
          />
          <FeatureCard
            icon={<MessageSquare size={28} />}
            title="Guided Chat"
            desc="Explore your thoughts through structured conversations built on proven CBT and mindfulness techniques recommended by professionals."
          />
          <FeatureCard
            icon={<Sparkles size={28} />}
            title="Evidence-Based"
            desc="Every feature is grounded in modern psychological research and reviewed by clinical professionals to ensure meaningful impact."
          />
        </div>

        <div className="lp-cta">
          <div className="lp-cta-card">
            <h2>Ready to begin your journey?</h2>
            <p>Take our quick 2-minute assessment and get a personalized wellness plan crafted just for you.</p>
            <button className="lp-btn-primary lp-btn-lg" onClick={() => navigate('/quiz')}>
              Start Free Assessment <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="lp-footer">
        <div className="lp-logo" style={{ justifyContent: 'center' }}>
          <Leaf size={18} />
          <span>Therapy Flow</span>
        </div>
        <p style={{ marginTop: '0.5rem', fontSize: '0.82rem', opacity: 0.6 }}>
          © {new Date().getFullYear()} Therapy Flow. Your mental wellness, always.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
