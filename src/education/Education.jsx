import "./Education.css";

export function Education() {
  return (
    <div className="main-content-wrapper">
      <section id="education" className="info-block">
        <h2 className="block-title">Education</h2>
        <div className="education-grid">
          <div className="education-card">
            <div className="card-header">
              <span className="badge">2023 — Present</span>
              <h3>Computer Science & Engineering</h3>
            </div>
            <p className="institution">
              UKIM - Faculty of Computer Science and Engineering (FINKI)
            </p>
            <p className="description">
              Currently mastering software engineering, data structures, and
              modern web architectures.
            </p>
          </div>

          <div className="education-card">
            <div className="card-header">
              <span className="badge">2019 — 2023</span>
              <h3>Pharmaceutical Technician</h3>
            </div>
            <p className="institution">MSU "Gjorche Petrov" - Prilep</p>
            <p className="description">
              Completed secondary medical education with a focus on pharmacy and
              chemistry.
            </p>
          </div>
        </div>
      </section>

      <section className="info-block">
        <h2 className="block-title">Current Focus</h2>
        <div className="focus-container">
          <div className="focus-item">
            <div className="focus-icon-box">⚡</div>
            <div className="focus-details">
              <h4>Software Development</h4>
              <p>
                Building scalable and performant web applications using React,
                Spring Boot, .Net and modern back-end technologies.
              </p>
            </div>
          </div>

          <div className="focus-container">
            <div className="focus-item">
              <div className="focus-icon-box">🚀</div>
              <div className="focus-details">
                <h4>Professional Growth</h4>
                <ul className="focus-list">
                  <li>Continuous improvement of programming skills</li>
                  <li>Working on real and practical projects</li>
                  <li>
                    Preparation for professional development and an industry
                    career
                  </li>
                </ul>
              </div>
            </div>

            <div className="focus-item">
              <div className="focus-icon-box">🤖</div>
              <div className="focus-details">
                <h4>Data Science & Machine Learning</h4>
                <ul className="focus-list">
                  <li>Learning ML fundamentals with scikit-learn and PyTorch</li>
                  <li>Data-driven problem solving and predictive analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="skills" className="info-block">
        <h2 className="block-title">Technical Skills</h2>
        <div className="skills-grid">
          {/* Programming */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">⌨️</span>
              <h3>Programming</h3>
            </div>
            <div className="skill-tags">
              <span>Java</span>
              <span>TypeScript</span>
              <span>JavaScript</span>
              <span>Python</span>
              <span>C#</span>
              <span>C++</span>
              <span>SQL</span>
              <span>Bash</span>
            </div>
          </div>

          {/* Frontend */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">🌐</span>
              <h3>Frontend</h3>
            </div>
            <div className="skill-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
              <span>Vite</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>
          </div>

          {/* Backend & Frameworks */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">⚙️</span>
              <h3>Backend & Frameworks</h3>
            </div>
            <div className="skill-tags">
              <span>Spring Boot</span>
              <span>Spring Security (JWT)</span>
              <span>Spring Data JPA / Hibernate</span>
              <span>REST APIs</span>
              <span>Flyway</span>
              <span>ASP.NET MVC</span>
              <span>Django REST</span>
            </div>
          </div>

          {/* Databases */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">🗄️</span>
              <h3>Databases</h3>
            </div>
            <div className="skill-tags">
              <span>PostgreSQL</span>
            </div>
          </div>

          {/* Testing */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">🧪</span>
              <h3>Testing</h3>
            </div>
            <div className="skill-tags">
              <span>JUnit 5</span>
              <span>Mockito</span>
              <span>Testcontainers</span>
            </div>
          </div>

          {/* DevOps & Tools */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">🛠️</span>
              <h3>DevOps & Tools</h3>
            </div>
            <div className="skill-tags">
              <span>Git</span>
              <span>Docker</span>
              <span>Docker Compose</span>
              <span>GitHub Actions</span>
              <span>Jenkins</span>
              <span>Kubernetes</span>
              <span>AWS</span>
              <span>Azure</span>
            </div>
          </div>

          {/* Data Science & ML */}
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">📊</span>
              <h3>Data Science & ML</h3>
            </div>
            <div className="skill-tags">
              <span>PyTorch</span>
              <span>scikit-learn</span>
              <span>Pandas</span>
              <span>NumPy</span>
              <span>Matplotlib</span>
              <span>Seaborn</span>
              <span>CNN</span>
              <span>LSTM</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
