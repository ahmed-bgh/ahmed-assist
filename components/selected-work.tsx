'use client';

import { useRef, useState } from 'react';

const projects = [
  {
    name: 'Impact Curve Global',
    description: 'Website, IT, and administrative coordination.',
    href: 'https://impactcurveglobal.com',
    video: '/portfolio-reels/impact-curve-global-reel.mp4',
    reelDescription: 'A project reel showing the Impact Curve Global website and its visual identity.',
  },
  {
    name: 'Erin Merelli',
    description: 'Website and practical digital support.',
    href: 'https://erinmerelli.com',
    video: '/portfolio-reels/erin-merelli-reel.mp4',
    reelDescription: 'A project reel showing the Erin Merelli website and its visual identity.',
  },
  {
    name: 'Lives Transformed',
    description: 'Website and digital support for a mission-led organization.',
    href: 'https://livestransformed.org',
    video: '/portfolio-reels/lives-transformed-reel.mp4',
    reelDescription: 'A project reel showing the Lives Transformed website and its visual identity.',
  },
] as const;

export function SelectedWork() {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);

  const toggleVideo = async (index: number) => {
    const video = videos.current[index];
    if (!video) return;

    if (!video.paused) {
      video.pause();
      setPlaying(null);
      return;
    }

    videos.current.forEach((other, otherIndex) => {
      if (otherIndex !== index && other && !other.paused) other.pause();
    });

    try {
      await video.play();
      setPlaying(index);
    } catch {
      setPlaying(null);
    }
  };

  return (
    <section id="selected-work" className="section selected-work-section">
      <div className="wrap">
        <div className="eyebrow">Selected work</div>
        <h2>Work you can see.</h2>
        <p className="lede">A few websites and ongoing support projects I’ve helped bring to life.</p>
        <div className="selected-work-grid">
          {projects.map((project, index) => {
            const isPlaying = playing === index;
            const videoId = `project-reel-${index}`;
            const descriptionId = `project-reel-description-${index}`;

            return (
              <article className="card project-card" key={project.name}>
                <div className="project-video-frame">
                  <video
                    ref={(element) => { videos.current[index] = element; }}
                    id={videoId}
                    className="project-video"
                    preload="metadata"
                    muted
                    playsInline
                    aria-describedby={descriptionId}
                    onPlay={() => setPlaying(index)}
                    onPause={() => setPlaying((current) => current === index ? null : current)}
                    onEnded={() => setPlaying(null)}
                  >
                    <source src={project.video} type="video/mp4" />
                    Your browser does not support the project reel video.
                  </video>
                  {!isPlaying && <div className="project-video-preview" aria-hidden="true"><span>Project reel</span></div>}
                  <button
                    type="button"
                    className="project-play"
                    aria-controls={videoId}
                    aria-pressed={isPlaying}
                    onClick={() => toggleVideo(index)}
                  >
                    <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
                    {isPlaying ? 'Pause project reel' : 'Watch project reel'}
                  </button>
                </div>
                <div className="project-card-copy">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <p id={descriptionId} className="sr-only">{project.reelDescription}</p>
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                    Visit website <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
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
