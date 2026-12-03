import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clapperboard,
  Dumbbell,
  HeartPulse,
  Play,
  Wind,
} from 'lucide-react';
import type { ReactNode } from 'react';

type Route = {
  tag: string;
  title: string;
  copy: string;
  meta: string;
  href: string;
  poster: string;
  icon: ReactNode;
  accent: 'green' | 'cyan' | 'amber';
};

const routes: Route[] = [
  {
    tag: 'Main project',
    title: 'Smart Body Recovery',
    copy:
      'Massage, SMR, recovery and movement — three vertical cuts in one visual language.',
    meta: '3 cuts · 9:16 · 1080×1920',
    href: '/massage-zeleninas/',
    poster: '/media/sbr/sbr-karaoke-poster.jpg',
    icon: <HeartPulse size={14} />,
    accent: 'green',
  },
  {
    tag: 'LoopingReality',
    title: 'Kite × AI',
    copy:
      'Real wind, generative glitches and a world that keeps looping mid-jump.',
    meta: 'AI short · 1.1K views · 9:16',
    href: '/medialab/#kite',
    poster: '/media/video-lab/kite-feature.jpg',
    icon: <Wind size={14} />,
    accent: 'cyan',
  },
  {
    tag: 'Fitness film',
    title: 'Transformation',
    copy:
      'A thirty-five-second story of training, recovery and the change that follows.',
    meta: '0:35 · 9:16 · fitness',
    href: '/medialab/#fitness',
    poster: '/media/video-lab/fitness-poster.jpg',
    icon: <Dumbbell size={14} />,
    accent: 'amber',
  },
];

export default function VideoLabSection() {
  return (
    <section id="video-lab" className="video-lab-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="video-lab"
        >
          <div className="video-lab-head">
            <div>
              <span className="mono-text video-lab-kicker">// VIDEO LAB</span>
              <h2 className="display-text video-lab-title">
                Three worlds. <span className="gradient-text">One reel.</span>
              </h2>
              <p className="mono-text video-lab-lede">
                The work behind the work: recovery, wind and fitness, cut for
                vertical platforms. Posters load first — video only when you press
                play — so the homepage stays fast on every device.
              </p>
            </div>
            <a className="video-lab-open" href="/medialab/">
              <Clapperboard size={16} />
              Open Video Lab
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="video-lab-grid">
            {routes.map((route) => (
              <a
                key={route.title}
                href={route.href}
                className={`video-lab-route is-${route.accent}`}
              >
                <span className="video-lab-media">
                  <img
                    src={route.poster}
                    alt={`${route.title} — video poster`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="video-lab-shade" aria-hidden="true" />
                  <span className="video-lab-badge">
                    {route.icon}
                    {route.tag}
                  </span>
                  <span className="video-lab-play" aria-hidden="true">
                    <Play size={17} fill="currentColor" />
                  </span>
                </span>
                <span className="video-lab-body">
                  <span className="video-lab-route-title">
                    {route.title}
                    <ArrowUpRight size={14} />
                  </span>
                  <span className="video-lab-copy">{route.copy}</span>
                  <span className="video-lab-meta">{route.meta}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="video-lab-foot">
            <span className="mono-text">
              Posters first · no video preload on the homepage
            </span>
            <span className="mono-text">
              LoopingReality · Fitness · AI experiments
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
