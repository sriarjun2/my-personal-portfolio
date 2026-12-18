import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import PropTypes from 'prop-types';
import { Fade } from 'react-awesome-reveal';
import Header from './Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from './FallbackSpinner';
import '../css/timeline.css';

const MarkdownLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

MarkdownLink.propTypes = {
  href: PropTypes.string,
  children: PropTypes.node,
};

MarkdownLink.defaultProps = {
  href: '',
  children: null,
};

function Experience(props) {
  const { header } = props;
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.experiences, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => err);
  }, []);

  return (
    <>
      <Header title={header} />
      {data ? (
        <div className="section-content-container">
          <Fade triggerOnce>
            {data.intro && (
              <div className="tile tl-intro-tile">
                <p>{data.intro}</p>
              </div>
            )}
            <div className="tl tl--experience">
              {data.experiences?.map((item) => (
                <div className="tl-item" key={item.title + item.dateText}>
                  <div className="tl-node--dot" />
                  <div className="tl-card">
                    <div className="tl-date">{item.dateText}</div>
                    <h2 className="tl-title">{item.title}</h2>
                    <div className="tl-subtitle">
                      <span className="accent">{item.subtitle}</span>
                      {item.workType ? ` · ${item.workType}` : ''}
                    </div>
                    <ul className="tl-list">
                      {item.workDescription.map((point) => (
                        <li key={point}>
                          <ReactMarkdown
                            components={{
                              p: 'span',
                              a: MarkdownLink,
                            }}
                          >
                            {point}
                          </ReactMarkdown>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Fade>
        </div>
      ) : <FallbackSpinner /> }
    </>
  );
}

Experience.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Experience;
