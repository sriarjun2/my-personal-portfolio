import React, { useState, useEffect } from 'react';
import Typewriter from 'typewriter-effect';
import { Fade } from 'react-awesome-reveal';
import { Link } from 'react-router-dom';
import endpoints from '../constants/endpoints';
import Social from './Social';
import FallbackSpinner from './FallbackSpinner';
import '../css/home.css';

function initialsOf(name) {
  if (!name) return '';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.home, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  return data ? (
    <Fade triggerOnce className="home-fade-container">
      <section className="hero" aria-label="Introduction">
        <div className="bento">
          <div className="tile hero-intro span-4 rspan-2">
            {data?.status && (
              <span className="hero-eyebrow">{data.status}</span>
            )}
            <h1 className="hero-name">
              {data?.greeting && (
                <span className="hero-greeting">{`${data.greeting} `}</span>
              )}
              <span className="hero-name-highlight">{data?.name}</span>
            </h1>
            {data?.title && (
              <p className="hero-subtitle">{data.title}</p>
            )}
            <div className="hero-roles">
              <span>I&apos;m&nbsp;</span>
              <Typewriter
                options={{
                  loop: true,
                  autoStart: true,
                  strings: data?.roles,
                }}
              />
            </div>
            {data?.tagline && <p className="hero-tagline">{data.tagline}</p>}
            <div className="hero-cta">
              <Link className="btn-pill btn-accent" to="/projects">
                View Projects
              </Link>
              {data?.resumePath && (
                <a
                  className="btn-pill btn-ghost"
                  href={`/${data.resumePath}`}
                  download={data?.resumeFileName || 'Resume.pdf'}
                >
                  Download Resume
                </a>
              )}
              <Link className="btn-pill btn-ghost" to="/contact">
                Contact
              </Link>
            </div>
          </div>

          <div className="tile hero-photo-tile span-2">
            {data?.profileImage ? (
              <div className="hero-photo-frame">
                <img
                  src={`/${data.profileImage}`}
                  alt={`${data?.name || 'Developer'} profile`}
                  className="hero-photo-img"
                />
                <div className="hero-photo-caption">
                  <span className="hero-photo-initials">{initialsOf(data?.name)}</span>
                  <span className="hero-photo-meta">B.Tech AI &amp; DS · 2028</span>
                </div>
              </div>
            ) : (
              <div className="tile--accent monogram">
                <span className="monogram-mark">{initialsOf(data?.name)}</span>
                <span className="monogram-label">{data?.name}</span>
              </div>
            )}
          </div>

          <div className="tile hero-social span-2">
            <span className="tile-label">Connect &amp; Profiles</span>
            <Social />
          </div>
        </div>
      </section>
    </Fade>
  ) : <FallbackSpinner />;
}

export default Home;
