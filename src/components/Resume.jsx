
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Fade } from 'react-awesome-reveal';
import Header from './Header';
import endpoints from '../constants/endpoints';
import FallbackSpinner from './FallbackSpinner';
import '../css/resume.css';

function Resume({ header }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(endpoints.resume, {
      method: 'GET',
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.error('Failed to load resume:', err));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Header title={header} />

      {data ? (
        <div className="section-content-container">
          <Fade triggerOnce>
            <div className="bento">
              <div className="tile resume-actions-tile span-6">
                <div className="resume-actions-info">
                  <span className="tile-label">Curriculum Vitae</span>
                  <h2 className="resume-actions-title">
                    {data.profile?.name} — Resume
                  </h2>
                </div>

                <div className="resume-actions-buttons">
                  <a
                    href={`/${data.filePath}`}
                    download={data.fileName || 'Sriarjun_V_Resume.pdf'}
                    className="btn-pill btn-accent"
                  >
                    Download Resume (PDF)
                  </a>

                  <a
                    href={`/${data.filePath}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-ghost"
                  >
                    Open PDF in Tab
                  </a>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn-pill btn-ghost"
                  >
                    Print Preview
                  </button>
                </div>
              </div>

              {data.profile && (
                <article
                  className="tile resume-preview-tile span-6"
                  aria-label="Resume Preview"
                >
                  <div className="resume-sheet-header">
                    <div>
                      <h2 className="resume-sheet-name">
                        {data.profile.name}
                      </h2>
                      <p className="resume-sheet-headline">
                        {data.profile.headline}
                      </p>
                    </div>

                    <div className="resume-sheet-contact">
                      <span>{data.profile.location}</span>

                      <a href={`mailto:${data.profile.email}`}>
                        {data.profile.email}
                      </a>

                      <span>{data.profile.phone}</span>
                    </div>
                  </div>

                  <p className="resume-sheet-summary">
                    {data.profile.summary}
                  </p>

                  <div className="resume-sheet-grid">
                    <section className="resume-sheet-section">
                      <h3 className="resume-section-heading">Education</h3>

                      <div className="resume-entry-title">
                        {data.profile.education?.degree}
                      </div>

                      <div className="resume-entry-sub">
                        {data.profile.education?.college}
                      </div>

                      <div className="resume-entry-meta">
                        {`CGPA: ${data.profile.education?.cgpa} · Expected Graduation: ${data.profile.education?.expectedGraduation}`}
                      </div>
                    </section>

                    <section className="resume-sheet-section">
                      <h3 className="resume-section-heading">
                        Technical Skills
                      </h3>

                      <ul className="resume-skill-list">
                        {data.profile.skills?.map((row) => (
                          <li key={row.group}>
                            <strong>{`${row.group}: `}</strong>
                            <span>{row.items}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="resume-sheet-section">
                      <h3 className="resume-section-heading">
                        Certifications
                      </h3>

                      <div className="resume-cert-list">
                        {data.profile.certifications?.map((cert) => (
                          <div key={cert.title} className="resume-cert-item">
                            <div className="resume-entry-title">
                              {cert.title}
                            </div>

                            <div className="resume-entry-meta">
                              {cert.date}
                            </div>

                            <p className="resume-entry-desc">
                              {cert.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="resume-sheet-section">
                      <h3 className="resume-section-heading">
                        Key Coursework
                      </h3>

                      <div className="resume-coursework-tags">
                        {data.profile.coursework?.map((course) => (
                          <span key={course} className="project-tag">
                            {course}
                          </span>
                        ))}
                      </div>
                    </section>
                  </div>
                </article>
              )}
            </div>
          </Fade>
        </div>
      ) : (
        <FallbackSpinner />
      )}
    </>
  );
}

Resume.propTypes = {
  header: PropTypes.string.isRequired,
};

export default Resume;
