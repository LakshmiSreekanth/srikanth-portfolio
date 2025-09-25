import React from 'react'
import './Experience.css'

const Experience = () => {
  const experienceData = [
    {
      id: 1,
      company: 'Zenecks',
      position: 'Full Stack Web Developer Intern',
      period: 'May 2023 - Jul 2023',
      location: 'Bangalore, Andhra Pradesh',
      description:
        'Internship focused on full stack development with modern technologies and real-world project experience.',
      achievements: [
        'Built and optimized web applications using React.js, Node.js, and SQL',
        'Implemented JWT-based authentication securing user sessions',
        'Reduced manual QA testing effort by ~24 hours per release cycle',
        'Integrated REST APIs and optimized backend data flows',
        'Created reusable UI components from Figma mockups',
        'Assisted in release automation and version control with Git',
      ],
      technologies: [
        'Python',
        'HTML',
        'CSS',
        'Javascript',
        'React.js',
        'Node.js',
        'Express.js',
        'SQL',

        'MongoDB',
        'AWS S3',
        'JWT',
        'REST APIs',
      ],
    },
    {
      id: 2,
      company: 'Freelance Projects',
      position: 'Web Developer',
      period: '2022 - Present',
      location: 'Remote',
      description:
        'Developing responsive web applications and websites for various clients.',
      achievements: [
        'Created multiple responsive web applications using React.js',
        'Implemented modern UI/UX designs with CSS3 and JavaScript',
        'Optimized website performance and SEO',
        'Collaborated with clients to understand requirements and deliver solutions',
      ],
      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React.js',
        'Bootstrap',
        'Node js',
        'Express js',
        'Git',
        'Sql',
        'python',
      ],
    },
  ]

  const educationData = [
    {
      id: 1,
      institution: 'Nxtwave Disruptive Technologies',
      degree: 'Industry Ready Certification in Full-stack Development',
      period: 'Jan 2024 - Ongoing',
      score: 'In Progress',
    },
    {
      id: 2,
      institution: 'Yogi Vemana University, YSR Kadapa',
      degree: 'B.Tech in Computer Science Engineering',
      period: '2022 - 2026',
      score: '8.0 CGPA',
    },
    {
      id: 3,
      institution: 'Sri Chaitanya Junior College, Kurnool',
      degree: 'Intermediate - MPC',
      period: '2020 - 2022',
      score: '78.0%',
    },
    {
      id: 4,
      institution: 'Sri Satya Sai, Nandyal',
      degree: 'Secondary School Certificate',
      period: '2019 - 2020',
      score: '10.0 CGPA',
    },
  ]

  const certificationsData = [
    {
      id: 1,
      name: 'Full Stack Web Development',
      issuer: 'Zenecks',
      date: '2023',
      description:
        'Hands-on internship experience in full-stack development building responsive web applications.',
    },
    {
      id: 2,
      name: 'Industry Ready Certificate',
      issuer: 'NxtWave Disruptive Technologies',
      date: '2024',
      description:
        'Intensive industry-focused training program mastering full-stack development toolkit.',
    },
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Experience & Education</h2>

        {/* Work Experience */}
        <div className="experience-section">
          <h3>Work Experience</h3>
          <div className="timeline">
            {experienceData.map(exp => (
              <div key={exp.id} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4>{exp.position}</h4>
                    <span className="timeline-period">{exp.period}</span>
                  </div>
                  <div className="timeline-company">
                    <strong>{exp.company}</strong> • {exp.location}
                  </div>
                  <p className="timeline-description">{exp.description}</p>

                  <div className="achievements">
                    <h5>Key Achievements:</h5>
                    <ul>
                      {exp.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="technologies-used">
                    <h5>Technologies:</h5>
                    <div className="tech-tags">
                      {exp.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="experience-section">
          <h3>Education</h3>
          <div className="education-grid">
            {educationData.map(edu => (
              <div key={edu.id} className="education-card">
                <div className="education-header">
                  <h4>{edu.institution}</h4>
                  <span className="education-period">{edu.period}</span>
                </div>
                <p className="education-degree">{edu.degree}</p>
                <div className="education-score">
                  <strong>Score: </strong>
                  {edu.score}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="experience-section">
          <h3>Certifications</h3>
          <div className="certifications-grid">
            {certificationsData.map(cert => (
              <div key={cert.id} className="certification-card">
                <h4>{cert.name}</h4>
                <div className="certification-meta">
                  <span className="issuer">{cert.issuer}</span>
                  <span className="date">{cert.date}</span>
                </div>
                <p>{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
