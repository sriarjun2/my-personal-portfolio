import React, { useState, useEffect } from 'react';
import { Fade } from 'react-awesome-reveal';
import PropTypes from 'prop-types';
import Header from './Header';
import endpoints from '../constants/endpoints';
import ProjectCard from './projects/ProjectCard';
import FallbackSpinner from './FallbackSpinner';
import '../css/projects.css';

const Projects = (props) => {
  const { header } = props;
  const [data, setData] = useState(null);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    fetch(endpoints.projects, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  const numberOfItems = showMore && data ? data.projects.length : 6;
  const visibleProjects = data?.projects?.slice(0, numberOfItems) || [];

  return (
    <>
      <Header title={header} />
      {data ? (
        <div className="section-content-container">
          <Fade triggerOnce>
            <div className="bento">
              {visibleProjects.map((project, index) => {
                let spanClass = 'span-2';
                if (index === 0) {
                  spanClass = 'span-4';
                } else if (visibleProjects.length === 4 && index >= 2) {
                  spanClass = 'span-3';
                }
                return (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    featured={index === 0}
                    spanClass={spanClass}
                  />
                );
              })}
            </div>
          </Fade>

          {!showMore && data.projects?.length > numberOfItems && (
            <div className="projects-more">
              <button
                type="button"
                className="btn-pill btn-ghost"
                onClick={() => setShowMore(true)}
              >
                Show more
              </button>
            </div>
          )}
        </div>
      ) : <FallbackSpinner /> }
    </>
  );
};

Projects.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Projects;
