import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Video, Calendar, Phone, Leaf, Sun, LogOut, Plus, Clock, Mic, MicOff, Camera, CameraOff, PhoneOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Chat from './Chat';
import MoodTracker from './MoodTracker';

/* ---- Sidebar Item ---- */
const SidebarItem: React.FC<{
  icon: React.ReactNode; label: string; active: boolean; onClick: () => void; badge?: number;
}> = ({ icon, label, active, onClick, badge }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
    borderRadius: 'var(--radius-md)', border: 'none', cursor: 'pointer',
    fontFamily: 'var(--font)', fontSize: '0.9rem', fontWeight: active ? 600 : 500,
    width: '100%', textAlign: 'left', position: 'relative',
    background: active ? 'linear-gradient(135deg, var(--sage-400), var(--sage-300))' : 'transparent',
    color: active ? 'white' : 'var(--text-secondary)',
    boxShadow: active ? '0 4px 15px rgba(122,171,122,0.3)' : 'none',
    transition: 'all 0.25s ease',
  }}
    onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--sage-50)'; }}
    onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
  >
    {icon}
    <span>{label}</span>
    {badge && badge > 0 && (
      <span style={{
        marginLeft: 'auto', fontSize: '0.68rem', fontWeight: 700,
        background: active ? 'rgba(255,255,255,0.25)' : 'var(--rose-100)',
        color: active ? 'white' : 'var(--rose-500)',
        padding: '2px 8px', borderRadius: 'var(--radius-full)',
      }}>{badge}</span>
    )}
  </button>
);

/* ---- Dashboard ---- */
const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [videoMuted, setVideoMuted] = useState(false);
  const [videoCamOff, setVideoCamOff] = useState(false);
  const [inCall, setInCall] = useState(false);

  const affirmation = useMemo(() => {
    const list = [
      "You are worthy of peace and happiness. 🌿",
      "Your feelings are valid and important. 💛",
      "Take one breath at a time. You are doing great. 🌸",
      "Progress is not linear, and that is okay. 🌊",
      "You are stronger than you think. ✨",
    ];
    return list[Math.floor(Math.random() * list.length)];
  }, []);

  const [appointments, setAppointments] = useState<any[]>([]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const [userName, setUserName] = useState('Guest');
  useEffect(() => {
    const user = localStorage.getItem('mindfree_user');
    if (user) {
      setUserName(user.split('@')[0]);
      const savedApts = localStorage.getItem(`appointments_${user}`);
      if (savedApts) {
        setAppointments(JSON.parse(savedApts));
      }
    }
  }, []);

  const handleBookSessionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const therapist = (form.elements.namedItem('therapist') as HTMLSelectElement).value;
    const date = (form.elements.namedItem('date') as HTMLInputElement).value;
    const time = (form.elements.namedItem('time') as HTMLInputElement).value;
    const type = (form.elements.namedItem('type') as HTMLSelectElement).value;

    const newApt = {
      id: Date.now(),
      therapist,
      specialty: therapist === 'Dr. Sarah Jenkins' ? 'CBT Specialist' : 'Mindfulness Coach',
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time,
      type,
      avatar: therapist === 'Dr. Sarah Jenkins' ? '👩‍⚕️' : '🧑‍⚕️'
    };

    const newApts = [...appointments, newApt];
    setAppointments(newApts);
    const user = localStorage.getItem('mindfree_user') || 'default';
    localStorage.setItem(`appointments_${user}`, JSON.stringify(newApts));
    setIsBookingModalOpen(false);
  };

  const greetHour = new Date().getHours();
  const greeting = greetHour < 12 ? 'Good morning' : greetHour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-page)' }}>

      {/* ---- Sidebar ---- */}
      <motion.aside
        initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          width: 260, background: 'white', display: 'flex', flexDirection: 'column',
          padding: '28px 20px', borderRight: '1px solid rgba(0,0,0,0.06)',
          position: 'sticky', top: 0, height: '100vh', zIndex: 20,
          boxShadow: '4px 0 20px rgba(0,0,0,0.03)',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, var(--sage-400), var(--sage-300))',
            color: 'white',
          }}>
            <Leaf size={18} />
          </div>
          <span style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
            Therapy Flow
          </span>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          <SidebarItem icon={<Sun size={19} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarItem icon={<MessageSquare size={19} />} label="AI Chat" active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} badge={1} />
          <SidebarItem icon={<Video size={19} />} label="Video Call" active={activeTab === 'video'} onClick={() => setActiveTab('video')} />
          <SidebarItem icon={<Calendar size={19} />} label="Sessions" active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')} />
        </nav>

        {/* User + Logout */}
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--lavender-200), var(--sage-200))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)',
            }}>
              A
            </div>
            <div>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: 2, color: 'var(--text-primary)', textTransform: 'capitalize' }}>{userName}</p>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 0 }}>Free Plan</p>
            </div>
          </div>
          <button onClick={() => navigate('/')} style={{
            display: 'flex', alignItems: 'center', gap: 8, background: 'none',
            border: 'none', cursor: 'pointer', color: 'var(--rose-400)',
            fontFamily: 'var(--font)', fontSize: '0.85rem', fontWeight: 500, padding: '8px 0',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--rose-500)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--rose-400)'}
          >
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </motion.aside>

      {/* ---- Main ---- */}
      <main style={{ flex: 1, padding: '32px 40px', overflowY: 'auto', maxHeight: '100vh' }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}
        >
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 4, textTransform: 'capitalize' }}>
              {greeting}, {userName} 👋
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 0 }}>How are you feeling today?</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '0.85rem' }}
              onClick={() => setIsBookingModalOpen(true)}>
              <Plus size={16} /> Book Session
            </button>
          </div>
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">

          {/* ---- OVERVIEW ---- */}
          {activeTab === 'overview' && (
            <motion.div key="overview"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
            >
              {/* Affirmation */}
              <motion.div whileHover={{ scale: 1.005 }} style={{
                padding: '32px 36px', borderRadius: 'var(--radius-xl)', marginBottom: 28,
                background: 'linear-gradient(135deg, var(--sage-300), var(--lavender-300))',
                color: 'white', position: 'relative', overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(122,171,122,0.25)',
              }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, opacity: 0.8, marginBottom: 8, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Daily Affirmation
                  </p>
                  <p style={{ fontSize: '1.35rem', fontWeight: 600, lineHeight: 1.5, marginBottom: 0 }}>
                    "{affirmation}"
                  </p>
                </div>
                {/* Decorative circle */}
                <div style={{
                  position: 'absolute', top: -40, right: -40, width: 200, height: 200,
                  borderRadius: '50%', background: 'rgba(255,255,255,0.08)',
                }} />
                <div style={{
                  position: 'absolute', bottom: -60, right: 60, width: 160, height: 160,
                  borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
                }} />
              </motion.div>

              {/* Grid: Mood + Sessions */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
                <MoodTracker />

                {/* Upcoming Sessions */}
                <div className="glass" style={{ padding: '24px 28px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: 'linear-gradient(135deg, var(--lavender-100), var(--lavender-200))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--lavender-400)',
                    }}>
                      <Calendar size={18} />
                    </div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 0 }}>Upcoming Sessions</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {appointments.length === 0 ? (
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>
                        No upcoming sessions yet.
                      </p>
                    ) : appointments.map(a => (
                      <div key={a.id} style={{
                        padding: '14px 16px', borderRadius: 'var(--radius-md)',
                        background: 'var(--sage-50)', border: '1px solid var(--sage-100)',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontSize: '1.5rem' }}>{a.avatar}</span>
                          <div>
                            <p style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 2 }}>{a.therapist}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>
                              {a.date} • {a.time}
                            </p>
                          </div>
                        </div>
                        <span style={{
                          fontSize: '0.7rem', fontWeight: 600, padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          background: a.type === 'Video' ? 'var(--sage-50)' : 'var(--lavender-50)',
                          color: a.type === 'Video' ? 'var(--sage-500)' : 'var(--lavender-400)',
                          border: `1px solid ${a.type === 'Video' ? 'var(--sage-100)' : 'var(--lavender-100)'}`,
                        }}>
                          {a.type}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button className="btn btn-primary" onClick={() => setIsBookingModalOpen(true)} style={{
                    width: '100%', marginTop: 20, padding: '12px', fontSize: '0.88rem',
                    borderRadius: 'var(--radius-md)',
                  }}>
                    <Plus size={16} /> Book New Session
                  </button>
                </div>
              </div>

              {/* Quick actions grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                {[
                  { icon: <MessageSquare size={22} />, title: 'AI Support', desc: 'Talk to our empathetic AI companion', tab: 'chat', color: '--sage' },
                  { icon: <Video size={22} />, title: 'Video Session', desc: 'Connect face-to-face with a therapist', tab: 'video', color: '--lavender' },
                  { icon: <Calendar size={22} />, title: 'Schedule', desc: 'Book your next wellness session', tab: 'appointments', color: '--sky' },
                ].map((card, i) => (
                  <motion.div key={i} className="glass" whileHover={{ y: -4, boxShadow: 'var(--shadow-xl)' }}
                    onClick={() => setActiveTab(card.tab)}
                    style={{ padding: '24px', cursor: 'pointer', transition: 'box-shadow 0.3s ease' }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: `var(${card.color}-50)`, display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: `var(${card.color}-400)`, marginBottom: 16,
                    }}>
                      {card.icon}
                    </div>
                    <h4 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 6 }}>{card.title}</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 0, lineHeight: 1.5 }}>{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ---- CHAT ---- */}
          {activeTab === 'chat' && (
            <motion.div key="chat"
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3 }}
            >
              <Chat />
            </motion.div>
          )}

          {/* ---- VIDEO ---- */}
          {activeTab === 'video' && (
            <motion.div key="video"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            >
              <div className="glass" style={{
                padding: 0, overflow: 'hidden', borderRadius: 'var(--radius-xl)',
              }}>
                {/* Video area */}
                <div style={{
                  height: 420, position: 'relative',
                  background: inCall
                    ? 'linear-gradient(160deg, #1a1a2e, #16213e)'
                    : 'linear-gradient(160deg, var(--sage-50), var(--lavender-50))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.5s ease',
                }}>
                  {!inCall ? (
                    <div style={{ textAlign: 'center' }}>
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{
                          width: 100, height: 100, borderRadius: '50%', margin: '0 auto 24px',
                          background: 'linear-gradient(135deg, var(--sage-200), var(--lavender-200))',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        <Video size={40} style={{ color: 'var(--sage-500)' }} />
                      </motion.div>
                      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 8 }}>Ready to connect?</h2>
                      <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: '0.92rem' }}>
                        Start a secure video session with your therapist
                      </p>
                      <button className="btn btn-primary" onClick={() => setInCall(true)}
                        style={{ padding: '14px 36px', fontSize: '1rem' }}>
                        <Video size={18} /> Start Call
                      </button>
                    </div>
                  ) : (
                    <>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
                        {videoCamOff ? '📷 Camera is off' : '🔴 Live — Connected'}
                      </p>
                      {/* Self view */}
                      <div style={{
                        position: 'absolute', bottom: 20, right: 20, width: 160, height: 120,
                        borderRadius: 'var(--radius-md)', background: '#0f3460',
                        border: '2px solid rgba(255,255,255,0.15)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem',
                      }}>
                        You
                      </div>
                      {/* Call timer */}
                      <div style={{
                        position: 'absolute', top: 20, left: 20,
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '8px 14px', borderRadius: 'var(--radius-full)',
                        background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)',
                        color: 'white', fontSize: '0.8rem',
                      }}>
                        <Clock size={14} /> 00:00
                      </div>
                    </>
                  )}
                </div>

                {/* Controls */}
                {inCall && (
                  <div style={{
                    padding: '20px', display: 'flex', justifyContent: 'center', gap: 16,
                    background: 'white',
                  }}>
                    {[
                      { icon: videoMuted ? <MicOff size={20}/> : <Mic size={20}/>, active: videoMuted, onClick: () => setVideoMuted(!videoMuted), danger: false },
                      { icon: videoCamOff ? <CameraOff size={20}/> : <Camera size={20}/>, active: videoCamOff, onClick: () => setVideoCamOff(!videoCamOff), danger: false },
                      { icon: <PhoneOff size={20}/>, active: false, onClick: () => setInCall(false), danger: true },
                    ].map((btn, i) => (
                      <motion.button key={i} onClick={btn.onClick}
                        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        style={{
                          width: 52, height: 52, borderRadius: '50%', border: 'none', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: btn.danger ? 'var(--rose-500)' : btn.active ? 'var(--rose-100)' : 'var(--sage-50)',
                          color: btn.danger ? 'white' : btn.active ? 'var(--rose-500)' : 'var(--text-secondary)',
                          boxShadow: btn.danger ? '0 4px 15px rgba(244,63,94,0.3)' : 'var(--shadow-sm)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {btn.icon}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ---- APPOINTMENTS ---- */}
          {activeTab === 'appointments' && (
            <motion.div key="appointments"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
            >
              <div className="glass" style={{ padding: '32px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 24 }}>Your Sessions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {appointments.length === 0 ? (
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
                      You have no scheduled sessions right now. Book one above!
                    </p>
                  ) : appointments.map(a => (
                    <div key={a.id} style={{
                      padding: '20px 24px', borderRadius: 'var(--radius-md)',
                      background: 'var(--sage-50)', border: '1px solid var(--sage-100)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <span style={{ fontSize: '2rem' }}>{a.avatar}</span>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 2 }}>{a.therapist}</p>
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 2 }}>{a.specialty}</p>
                          <p style={{ fontSize: '0.78rem', color: 'var(--sage-400)', fontWeight: 600, marginBottom: 0 }}>
                            {a.date} at {a.time}
                          </p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 10 }}>
                        <button className="btn btn-outline" style={{ padding: '8px 18px', fontSize: '0.82rem' }}>Reschedule</button>
                        <button className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.82rem' }}>
                          {a.type === 'Video' ? <><Video size={14} /> Join</> : <><MessageSquare size={14} /> Chat</>}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- Helpline ---- */}
        <div style={{
          marginTop: 40, padding: '24px 32px', borderRadius: 'var(--radius-lg)',
          background: 'var(--rose-50)', border: '1px solid var(--rose-100)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexWrap: 'wrap', gap: 20,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Phone size={18} style={{ color: 'var(--rose-400)' }} />
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--rose-500)' }}>Need Urgent Help?</span>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="tel:988" style={{
              padding: '8px 18px', borderRadius: 'var(--radius-full)', fontWeight: 600,
              fontSize: '0.82rem', background: 'white', color: 'var(--rose-500)',
              border: '1px solid var(--rose-100)', transition: 'all 0.2s ease',
              textDecoration: 'none',
            }}>
              📞 988 Crisis Lifeline
            </a>
            <a href="tel:1-800-273-8255" style={{
              padding: '8px 18px', borderRadius: 'var(--radius-full)', fontWeight: 600,
              fontSize: '0.82rem', background: 'white', color: 'var(--rose-500)',
              border: '1px solid var(--rose-100)', transition: 'all 0.2s ease',
              textDecoration: 'none',
            }}>
              📞 Prevention Helpline
            </a>
          </div>
        </div>

        {/* ---- Booking Modal ---- */}
        <AnimatePresence>
          {isBookingModalOpen && (
            <div style={{
              position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)'
            }}>
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="glass" style={{ width: 400, padding: 32, position: 'relative' }}
              >
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 20 }}>Book New Session</h3>
                <form onSubmit={handleBookSessionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>Therapist</label>
                    <select name="therapist" className="input" required style={{ width: '100%' }}>
                      <option value="Dr. Sarah Jenkins">Dr. Sarah Jenkins (CBT)</option>
                      <option value="Mark Thompson">Mark Thompson (Mindfulness)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>Date</label>
                    <input type="date" name="date" className="input" required style={{ width: '100%' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>Time</label>
                      <input type="time" name="time" className="input" required style={{ width: '100%' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>Format</label>
                      <select name="type" className="input" required style={{ width: '100%' }}>
                        <option value="Video">Video Call</option>
                        <option value="Chat">Text Chat</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 10 }}>
                    <button type="button" className="btn btn-outline" onClick={() => setIsBookingModalOpen(false)} style={{ padding: '10px 16px' }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" style={{ padding: '10px 16px' }}>Confirm Booking</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default Dashboard;
