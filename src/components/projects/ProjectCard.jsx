import React from 'react';
import PropTypes from 'prop-types';
import ReactMarkdown from 'react-markdown';

const ProjectCard = ({ project, featured = false, spanClass = '' }) => {
  const parseBodyText = (text) => <ReactMarkdown>{text}</ReactMarkdown>;
  const resolvedSpan = spanClass || (featured ? 'span-4' : 'span-2');

  return (
    <article
      className={`tile tile--interactive project-card ${resolvedSpan} ${
        featured ? 'project-card--featured' : ''
      }`}
    >
      {project?.image && (
        <div className="project-card__media">
          <img src={`/${project.image}`} alt={`${project.title} preview`} />
        </div>
      )}

      <div className="project-card__body">
        <h2 className="project-card__title">{project.title}</h2>
        <div className="project-card__text">{parseBodyText(project.bodyText)}</div>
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
                {link.text}
                {' '}
                ↗
              </a>
            ))}
          </div>
        )}
        {project?.statusNote && (
          <div className="project-card__status">{project.statusNote}</div>
        )}
        {project?.tags?.length > 0 && (
          <div className="project-card__tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

ProjectCard.propTypes = {
  featured: PropTypes.bool,
  spanClass: PropTypes.string,
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    bodyText: PropTypes.string.isRequired,
    image: PropTypes.string,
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
