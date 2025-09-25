import React from 'react'
import './Skills.css'

const Skills = () => {
  const skillsData = [
    {
      category: 'Frontend',
      skills: [
        {name: 'HTML', level: 98},
        {name: 'CSS', level: 97},
        {name: 'JavaScript', level: 97},
        {name: 'React.js', level: 98},
        {name: 'Bootstrap', level: 95},
      ],
    },
    {
      category: 'Backend',
      skills: [
        {name: 'Python', level: 98},
        {name: 'Node.js', level: 97},
        {name: 'Express.js', level: 96},
      ],
    },
    {
      category: 'Databases & Tools',
      skills: [
        {name: 'SQLite', level: 97},
        {name: 'Git', level: 85},
        {name: 'Figma', level: 95},
        {name: 'REST APIs', level: 95},
      ],
    },
  ]

  const SkillBar = ({skill, level}) => (
    <div className="skill-item">
      <div className="skill-info">
        <span className="skill-name">{skill}</span>
        <span className="skill-percentage">{level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-progress" style={{width: `${level}%`}}></div>
      </div>
    </div>
  )

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skillsData.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skillIndex}
                    skill={skill.name}
                    level={skill.level}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <h3>Additional Competencies</h3>
          <div className="competencies">
            <span className="competency-tag">Responsive Design</span>
            <span className="competency-tag">UI/UX Design</span>
            <span className="competency-tag">Mobile App Development</span>
            <span className="competency-tag">AI/ML Basics</span>
            <span className="competency-tag">Data Analytics</span>
            <span className="competency-tag">Problem Solving</span>
            <span className="competency-tag">Team Collaboration</span>
            <span className="competency-tag">Agile Methodology</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
