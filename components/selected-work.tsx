'use client';

import { useRef, useState } from 'react';

const projects = [
  {
    id: 'impact-curve-global',
    name: 'Impact Curve Global',
    contribution: 'I built the website, later updated its design and messaging, and helped set up Google Forms workflows.',
    caseStudy: '/work/impact-curve-global',
    href: 'https://impactcurveglobal.com',
    video: '/media/v1/portfolio-reels/impact-curve-global-reel.mp4',
    poster: '/media/v1/portfolio-posters/impact-curve-global.webp',
  },
  {
    id: 'erin-merelli',
    name: 'Erin Merelli',
    contribution: 'I expanded the website, prepared a course presentation, and helped with emails sent after purchase.',
    caseStudy: '/work/erin-merelli',
    href: 'https://erinmerelli.com',
    video: '/media/v1/portfolio-reels/erin-merelli-reel.mp4',
    poster: '/media/v1/portfolio-posters/erin-merelli.webp',
  },
  {
    id: 'lives-transformed',
    name: 'Lives Transformed',
    contribution: 'I helped complete the website by adding and refining its content and sections.',
    caseStudy: '/work/lives-transformed',
    href: 'https://livestransformed.org',
    video: '/media/v1/portfolio-reels/lives-transformed-reel.mp4',
    poster: '/media/v1/portfolio-posters/lives-transformed.webp',
  },
] as const;

export function SelectedWork() {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number[]>([]);

  const toggleVideo = async (index: number) => {
    const video = videos.current[index];
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      // Keep the play button available for retrying.
    }
  };

  return (
    <section id="selected-work" className="section selected-work-section">
      <div className="wrap">
        <div className="eyebrow">Selected work</div>
        <h2>What I’ve done for clients</h2>
        <div className="selected-work-grid">
          {projects.map((project, index) => {
            const isPlaying = playing.includes(index);
            return (
              <article className="card project-card" id={project.id} tabIndex={-1} key={project.id}>
                <div className="project-video-frame">
                  <video
                    ref={(element) => {
                      videos.current[index] = element;
                    }}
                    id={`project-reel-${index}`}
                    className="project-video"
                    preload="none"
                    muted
                    loop
                    playsInline
                    poster={project.poster}
                    onPlay={() =>
                      setPlaying((current) =>
                        current.includes(index) ? current : [...current, index],
                      )
                    }
                    onPause={() =>
                      setPlaying((current) =>
                        current.filter((item) => item !== index),
                      )
                    }
                    onEnded={() =>
                      setPlaying((current) =>
                        current.filter((item) => item !== index),
                      )
                    }
                  >
                    <source src={project.video} type="video/mp4" />
                  </video>
                  <button
                    type="button"
                    className="project-play"
                    aria-controls={`project-reel-${index}`}
                    aria-label={`${isPlaying ? 'Pause' : 'Play'} ${project.name} project reel`}
                    onClick={() => toggleVideo(index)}
                  >
                    <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
                  </button>
                </div>
                <div className="project-card-copy">
                  <h3>{project.name}</h3>
                  <p>{project.contribution}</p>
                  <p>
                    <a className="project-link" href={project.caseStudy}>
                      Read the {project.name} case study
                    </a>
                  </p>
                  <a
                    className="project-link"
                    href={project.href}
                    aria-label={`Check live website: ${project.name}`}
                  >
                    Check live website <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
