import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  Clapperboard,
  Film,
  HeartPulse,
  Instagram,
  Layers,
  MessageCircle,
  Music2,
  Play,
  Send,
  Youtube,
} from 'lucide-react';

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/massage.zeleninas/', icon: 'fb' },
  { label: 'Instagram', href: 'https://www.instagram.com/massage_zeleninas/', icon: 'ig' },
  { label: 'YouTube', href: 'https://www.youtube.com/@massage_zeleninas', icon: 'yt' },
  { label: 'Telegram', href: 'https://t.me/massage_zeleninas', icon: 'tg' },
];

const iconMap: Record<string, ReactNode> = {
  fb: <Send size={15} />,
  ig: <Instagram size={15} />,
  yt: <Youtube size={15} />,
  tg: <MessageCircle size={15} />,
};

const works = [
  {
    id: 'karaoke',
    badge: 'FINAL CUT',
    title: 'Karaoke Reel',
    meta: '0:16 · 9:16 · lyric-synced',
    src: '/media/sbr/sbr-karaoke.mp4',
    poster: '/media/sbr/sbr-karaoke-poster.jpg',
    description:
      'The final vertical cut with word-synced lyrics, built from the main promo audio only — vocals and instrumental separated, then re-timed into large, readable lines.',
  },
  {
    id: 'layered',
    badge: 'SOUND DESIGN',
    title: 'Layered Audio',
    meta: '0:20 · 9:16 · full mix',
    src: '/media/sbr/sbr-layered.mp4',
    poster: '/media/sbr/sbr-layered-poster.jpg',
    description:
      'The same story with a complete layered mix: voice, instrumental bed and sound design. A twenty-second vertical promo made for social feeds.',
  },
  {
    id: 'master',
    badge: 'SOURCE MASTER',
    title: 'Clean Master',
    meta: '0:20 · 9:16 · no captions',
    src: '/media/sbr/sbr-master.mp4',
    poster: '/media/sbr/sbr-master-poster.jpg',
    description:
      'The clean source master: vertical footage without captions or platform plaques, ready for re-cuts and platform-specific versions.',
  },
];

const highlights = [
  {
    icon: <Music2 size={17} />,
    title: 'Word-synced typography',
    text: 'Current-word highlighting, sized to stay readable on a phone without covering the movement.',
  },
  {
    icon: <Layers size={17} />,
    title: 'One story, layered sound',
    text: 'Separated vocals and instrumental, rebuilt into a clean mix for every version of the cut.',
  },
  {
    icon: <Film size={17} />,
    title: 'Platform-ready masters',
    text: '9:16, 1080×1920, H.264 CRF 17, yuv420p — consistent on mobile, desktop and every social feed.',
  },
];

export default function MassageSection() {
  const [activeId, setActiveId] = useState(works[0].id);
  const playerRef = useRef<HTMLDivElement>(null);
  const active = works.find((work) => work.id === activeId) ?? works[0];

  const selectWork = (id: string) => {
    setActiveId(id);
    if (window.matchMedia('(max-width: 900px)').matches) {
      window.requestAnimationFrame(() => {
        playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  };

  return (
    <section id="massage" className="sbr-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="glass-card sbr-card"
        >
          <div className="sbr-eyebrow">
            <HeartPulse size={20} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
            <span className="mono-text">FEATURED PROJECT · VIDEO PORTFOLIO</span>
          </div>

          <div className="sbr-layout">
            <div className="sbr-player-shell" ref={playerRef}>
              <div className="sbr-player">
                <video
                  key={active.src}
                  controls
                  playsInline
                  preload="none"
                  poster={active.poster}
                  aria-label={`${active.title} — Smart Body Recovery`}
                >
                  <source src={active.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="sbr-player-caption">
                <span className="sbr-live-dot" aria-hidden="true" />
                <span>
                  Playing <strong>{active.title}</strong>
                </span>
                <span className="sbr-player-spec">9:16 · 1080×1920</span>
              </div>
            </div>

            <div className="sbr-copy">
              <h2 className="display-text sbr-title">
                <span style={{ color: '#f1f5f9' }}>Smart Body Recovery.</span>{' '}
                <span className="gradient-text">The Zelenins&apos; Path</span>
              </h2>

              <p className="mono-text sbr-lead">
                Classic and sports massage, SMR, fitness nutrition and biomechanics.
                Restoring the body by combining professional massage, movement,
                nutrition and an individual approach — across every platform.
              </p>

              <p className="sbr-body">
                A single visual language for the project: technique breakdowns, SMR
                explainers and recovery advice, cut into vertical stories that stay
                sharp from a phone screen to the desktop.
              </p>

              <div className="sbr-chips" aria-label="Video specifications">
                {['9:16 vertical', '1080×1920', 'H.264 · CRF 17', '30 fps'].map((chip) => (
                  <span key={chip} className="sbr-chip">{chip}</span>
                ))}
              </div>

              <div className="sbr-highlights">
                {highlights.map((item) => (
                  <div key={item.title} className="sbr-highlight">
                    <span className="sbr-highlight-icon">{item.icon}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sbr-actions">
                <a href="/massage-zeleninas/" className="sbr-btn sbr-btn-primary">
                  Open project page
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://www.youtube.com/@LoopingReality"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sbr-btn sbr-btn-ghost"
                >
                  <Clapperboard size={16} />
                  LoopingReality on YouTube
                </a>
              </div>

              <div className="sbr-socials">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sbr-social"
                  >
                    {iconMap[social.icon]}
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="sbr-gallery">
            <div className="sbr-gallery-head">
              <span className="mono-text">SELECTED CUTS</span>
              <span className="mono-text">03 VERSIONS</span>
            </div>
            <div className="sbr-works">
              {works.map((work) => {
                const isActive = work.id === active.id;
                return (
                  <button
                    key={work.id}
                    type="button"
                    className={`sbr-work${isActive ? ' is-active' : ''}`}
                    onClick={() => selectWork(work.id)}
                    aria-pressed={isActive}
                  >
                    <span className="sbr-work-thumb">
                      <img src={work.poster} alt="" loading="lazy" />
                      <span className="sbr-work-play" aria-hidden="true">
                        <Play size={14} fill="currentColor" />
                      </span>
                    </span>
                    <span className="sbr-work-body">
                      <span className="sbr-work-badge">{work.badge}</span>
                      <strong>{work.title}</strong>
                      <span className="sbr-work-meta">{work.meta}</span>
                      <span className="sbr-work-desc">{work.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sbr-crosslink">
            <span className="mono-text">MORE VIDEO WORK</span>
            <a href="/medialab/">
              Kite × AI · Fitness · Experiments
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
