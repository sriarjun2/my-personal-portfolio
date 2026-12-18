import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import PropTypes from 'prop-types';
import { Fade } from 'react-awesome-reveal';
import Header from './Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from './FallbackSpinner';
import '../css/skills.css';

function Skills(props) {
  const { header } = props;
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.skills, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  const totalCategories = data?.skills?.length || 0;

  return (
    <>
      <Header title={header} />
      {data ? (
        <div className="section-content-container">
          <Fade triggerOnce>
            <div className="bento">
              {data.intro && (
                <div className="tile skills-intro-tile span-6">
                  <ReactMarkdown>{data.intro}</ReactMarkdown>
                </div>
              )}
              {data.skills?.map((category, index) => {
                // Balance rows in the 6-column bento grid when there are 5 categories
                const isSecondRowPair = totalCategories === 5 && index >= 3;
                const spanClass = isSecondRowPair ? 'span-3' : 'span-2';
                return (
                  <div
                    key={category.title}
                    className={`tile tile--interactive skill-category-tile ${spanClass}`}
                  >
                    <h2 className="skill-category-title">{category.title}</h2>
                    <div className="skill-grid">
                      {category.items.map((item) => (
                        <div key={item.title} className="skill-item">
                          <img src={`/${item.icon}`} alt={`${item.title} icon`} />
                          <span>{item.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              {data.note && (
                <div className="tile skills-note-tile span-6">
                  <span className="tile-label">Editable Skills Config</span>
                  <p className="skills-note-text">{data.note}</p>
                </div>
              )}
            </div>
          </Fade>
        </div>
      ) : <FallbackSpinner /> }
    </>
  );
}

Skills.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Skills;
