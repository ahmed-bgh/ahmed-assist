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
  const [pausedVideos, setPausedVideos] = useState<number[]>([]);

  const toggleVideo = async (index: number) => {
    const video = videos.current[index];
    if (!video) return;

    if (!video.paused) {
      video.pause();
      setPausedVideos((current) => current.includes(index) ? current : [...current, index]);
      return;
    }

    try {
      await video.play();
      setPausedVideos((current) => current.filter((pausedIndex) => pausedIndex !== index));
    } catch {
      setPausedVideos((current) => current.includes(index) ? current : [...current, index]);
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
            const isPaused = pausedVideos.includes(index);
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
                    autoPlay
                    loop
                    aria-describedby={descriptionId}
                    onPlay={() => setPausedVideos((current) => current.filter((pausedIndex) => pausedIndex !== index))}
                    onPause={() => setPausedVideos((current) => current.includes(index) ? current : [...current, index])}
                  >
                    <source src={project.video} type="video/mp4" />
                    Your browser does not support the project reel video.
                  </video>
                  <button
                    type="button"
                    className="project-play"
                    aria-controls={videoId}
                    aria-pressed={!isPaused}
                    aria-label={isPaused ? `Play ${project.name} project reel` : `Pause ${project.name} project reel`}
                    title={isPaused ? 'Play project reel' : 'Pause project reel'}
                    onClick={() => toggleVideo(index)}
                  >
                    <span aria-hidden="true">{isPaused ? '▶' : 'Ⅱ'}</span>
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
