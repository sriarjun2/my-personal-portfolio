
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import ReactMarkdown from 'react-markdown';

const ProjectCard = ({ project, featured = false, spanClass = '' }) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const parseBodyText = (text) => <ReactMarkdown>{text}</ReactMarkdown>;
  const resolvedSpan = spanClass || (featured ? 'span-4' : 'span-2');

  const screenshots = project?.screenshots?.length
    ? project.screenshots
    : project?.image
      ? [project.image]
      : [];

  const openGallery = () => {
    setActiveIndex(0);
    setGalleryOpen(true);
  };

  const closeGallery = () => setGalleryOpen(false);

  const showPrevious = () => {
    setActiveIndex((current) =>
      (current - 1 + screenshots.length) % screenshots.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      (current + 1) % screenshots.length
    );
  };

  useEffect(() => {
    if (!galleryOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeGallery();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryOpen, screenshots.length]);

  return (
    <>
      <article
        className={`tile tile--interactive project-card ${resolvedSpan} ${
          featured ? 'project-card--featured' : ''
        }`}
      >
        {project?.image && (
          <div className="project-card__media">
            <button
              type="button"
              onClick={openGallery}
              aria-label={`View ${project.title} screenshots`}
              style={{
                display: 'block',
                width: '100%',
                padding: 0,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              <img
                src={`/${project.image}`}
                alt={`${project.title} preview`}
                style={{ display: 'block', width: '100%' }}
              />
            </button>
          </div>
        )}

        <div className="project-card__body">
          <h2 className="project-card__title">{project.title}</h2>
          <div className="project-card__text">
            {parseBodyText(project.bodyText)}
          </div>
        </div>

        <div className="project-card__footer">
          {project?.links?.length > 0 && (
            <div className="project-card__links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="proj-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.text} ↗
                </a>
              ))}
            </div>
          )}

          {project?.statusNote && (
            <div className="project-card__status">
              {project.statusNote}
            </div>
          )}

          {project?.tags?.length > 0 && (
            <div className="project-card__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {galleryOpen && (
        <div
          onClick={closeGallery}
          role="presentation"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0, 0, 0, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} screenshot gallery`}
            onClick={(event) => event.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1000px',
              textAlign: 'center',
              color: '#fff',
            }}
          >
            <button
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              style={{
                position: 'absolute',
                top: '-45px',
                right: 0,
                fontSize: '30px',
                color: '#fff',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              ×
            </button>

            <img
              src={`/${screenshots[activeIndex]}`}
              alt={`${project.title} screenshot ${activeIndex + 1}`}
              style={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: '70vh',
                margin: '0 auto',
                objectFit: 'contain',
                borderRadius: '8px',
              }}
            />

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '25px',
                marginTop: '18px',
              }}
            >
              <button
                type="button"
                onClick={showPrevious}
                disabled={screenshots.length <= 1}
                style={galleryButtonStyle}
              >
                ← Previous
              </button>

              <span>
                {activeIndex + 1} / {screenshots.length}
              </span>

              <button
                type="button"
                onClick={showNext}
                disabled={screenshots.length <= 1}
                style={galleryButtonStyle}
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const galleryButtonStyle = {
  padding: '10px 16px',
  border: '1px solid rgba(255,255,255,0.5)',
  borderRadius: '6px',
  background: 'rgba(255,255,255,0.1)',
  color: '#fff',
  cursor: 'pointer',
};

ProjectCard.propTypes = {
  featured: PropTypes.bool,
  spanClass: PropTypes.string,
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    bodyText: PropTypes.string.isRequired,
    image: PropTypes.string,
    screenshots: PropTypes.arrayOf(PropTypes.string),
    statusNote: PropTypes.string,
    links: PropTypes.arrayOf(PropTypes.shape({
      text: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })),
    tags: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};

ProjectCard.defaultProps = {
  featured: false,
  spanClass: '',
};

export default ProjectCard;
