import './App.css'

const projects = [
  {
    title: 'Workout Builder',
    stack: 'React.js, Spring Boot, Java, MySQL, JWT, REST API',
    summary:
      'A fitness intelligence platform that creates personalized workout routines from user goals, preferences, and progress data.',
    points: [
      'Built workout planning, exercise categorization, and progress monitoring modules through REST APIs.',
      'Designed an interactive React dashboard for routine creation, tracking, and performance visualization.',
      'Integrated MySQL for user profiles, workout schedules, and exercise history.',
    ],
  },
  {
    title: 'Smart Bus Tracking System',
    stack: 'React.js, Spring Boot, MySQL, GPS, REST API',
    summary:
      'A real-time tracking system that helps students and commuters monitor bus locations and arrival estimates.',
    points: [
      'Integrated GPS-based location tracking with REST APIs for live bus movement and route updates.',
      'Built a responsive dashboard for routes, current locations, schedules, and tracking details.',
      'Implemented backend modules for buses, routes, schedules, and user information.',
    ],
  },
  {
    title: 'Learning Resource Tracker',
    stack: 'Java, JSP, Servlets, MySQL, JDBC, Maven',
    summary:
      'A web application for organizing courses, articles, videos, and tutorials in one structured resource library.',
    points: [
      'Developed CRUD workflows using Servlets, JSP, JDBC, and MySQL with an MVC structure.',
      'Created responsive JSP pages for listing, adding, updating, and deleting resources.',
      'Implemented DAO and model layers to keep database interactions maintainable.',
    ],
  },
  {
    title: 'Eco Coders',
    stack: 'AI, IoT, GPS, Computer Vision, Flutter',
    summary:
      'A gamified sustainability platform that verifies eco-friendly missions and rewards user participation.',
    points: [
      'Used AI image verification and GPS validation to authenticate environmental activities.',
      'Designed a scalable architecture for secure data processing and activity analytics.',
      'Combined mobile-first UX thinking with AI and IoT workflows.',
    ],
  },
]

const skillGroups = [
  ['ML & AI', 'Machine Learning', 'Computer Vision', 'AI Workflows', 'Data Validation'],
  ['Languages', 'Python', 'Java', 'C/C++', 'JavaScript', 'HTML', 'CSS'],
  ['ML Engineering', 'FastAPI', 'Docker', 'REST APIs', 'MySQL', 'Data Processing'],
  ['Product UI', 'React.js', 'Flutter', 'Responsive UI', 'Dashboard Design'],
  ['Data & Tools', 'MySQL', 'Git', 'Docker', 'Maven'],
  ['Core CS', 'DSA', 'OOP in Java', 'DBMS', 'Operating Systems'],
]

const education = [
  {
    title: 'B.E. CSE (AIML)',
    meta: 'Sri Eshwar College of Engineering',
    detail: 'CGPA 7.3, 3rd semester, 2024 - 2028',
  },
  {
    title: 'Class XII',
    meta: 'Swami Matriculation School',
    detail: '90%, 2023',
  },
  {
    title: 'Class X',
    meta: 'Swami Matriculation School',
    detail: '78%, 2021',
  },
]

function App() {
  return (
    <main className="portfolio-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Surya R home">
          <span>SR</span>
          Surya R
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero-section" id="top">
        <p className="hero-name">Surya R</p>
        <div className="hero-content">
          <p className="availability">
            <span aria-hidden="true"></span>
            Open to work, internships, and project collaborations
          </p>
          <h1>Machine learning engineer building practical AI-powered products.</h1>
          <p className="hero-copy">
            I am a CSE AIML undergraduate focused on machine learning,
            computer vision, and applied AI systems that solve real user
            problems.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="mailto:surya090943@gmail.com">
              Hire me
            </a>
            <a className="secondary-action" href="#projects">
              View projects
            </a>
          </div>
        </div>

        <aside className="profile-panel" aria-label="Profile highlights">
          <div className="profile-card">
            <p className="eyebrow">Current focus</p>
            <h2>Machine learning, computer vision, and AI product engineering.</h2>
            <div className="quick-stats">
              <div>
                <strong>270+</strong>
                <span>LeetCode solved</span>
              </div>
              <div>
                <strong>1000+</strong>
                <span>SkillRack solved</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Applied projects</span>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="intro-band" aria-label="Professional summary">
        <p>
          I enjoy building complete systems: clean interfaces, dependable APIs,
          useful data flows, and ML-powered product experiences that make sense
          for real users.
        </p>
        <div className="contact-strip">
          <a href="tel:+916379894472">+91 63798 94472</a>
          <a href="mailto:surya090943@gmail.com">surya090943@gmail.com</a>
          <span>Coimbatore, India</span>
        </div>
      </section>

      <section className="section-block" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Projects connecting AI ideas with usable software</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <p className="project-stack">{project.stack}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Capability map</p>
          <h2>Tools I use to build ML-driven applications</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map(([group, ...skills]) => (
            <div className="skill-card" key={group}>
              <h3>{group}</h3>
              <div>
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="two-column-section">
        <div className="section-heading">
          <p className="eyebrow">Education</p>
          <h2>Learning path</h2>
        </div>
        <div className="timeline">
          {education.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.meta}</p>
              <span>{item.detail}</span>
            </article>
          ))}
        </div>
        <div className="achievement-card">
          <p className="eyebrow">Coding profiles</p>
          <h2>Consistent problem solving practice</h2>
          <div className="rank-list">
            <p>
              <strong>LeetCode:</strong> 270+ solved, global rank 538,722
            </p>
            <p>
              <strong>SkillRack:</strong> 1000+ solved, global rank 24,526
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="availability">
            <span aria-hidden="true"></span>
            Available now
          </p>
          <h2>Open to work and ready to contribute.</h2>
          <p>
            I am looking for machine learning internships, AI engineering
            roles, and meaningful collaborations where I can build, learn, and
            improve intelligent products with a strong engineering team.
          </p>
        </div>
        <a className="primary-action" href="mailto:surya090943@gmail.com">
          Contact Surya
        </a>
      </section>
    </main>
  )
}

export default App
