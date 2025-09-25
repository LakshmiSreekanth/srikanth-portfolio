import React from 'react'
import './Projects.css'

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: 'Tasty Kitchens (Swiggy/Zomato Clone)',
      description:
        'A responsive online food ordering system similar to Swiggy/Zomato with restaurant listings, cart functionality, and user authentication.',
      image: '🍕',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React.js',
        'Bootstrap',
        'REST APIs',
        'Node Js',
      ],
      features: [
        'User authentication & protected routes',
        'Restaurant listing with sort/filter',
        'Shopping cart functionality',
        'Responsive design',
        'REST API integration',
      ],
      liveLink: 'https://foodappsrikanth.ccbp.tech',
      githubLink: '#',
      status: 'Live',
    },
    {
      id: 2,
      title: 'Nxt Trendz (ECommerce Clone)',
      description:
        'Amazon/Flipkart inspired e-commerce platform with product listings, user authentication, and shopping cart features.',
      image: '🛒',
      technologies: [
        'React.js',
        'JavaScript',
        'CSS',
        'Bootstrap',
        'JWT',
        'REST APIs',
        'Node Js',
      ],
      features: [
        'JWT-based authentication',
        'Product catalog with search',
        'Shopping cart management',
        'Responsive UI design',
        'Secure user sessions',
      ],
      liveLink: 'https://srikanthtrends.ccbp.tech',
      githubLink: '#',
      status: 'Live',
    },
    {
      id: 3,
      title: 'Wikipedia Search Application',
      description:
        'Custom Wikipedia search application with intuitive interface for accessing and viewing relevant information efficiently.',
      image: '🔍',
      technologies: ['HTML', 'CSS', 'JavaScript', 'REST APIs', 'Bootstrap'],
      features: [
        'Real-time search functionality',
        'Clean, modern interface',
        'API integration',
        'Responsive design',
        'Search result optimization',
      ],
      liveLink: 'https://srikanthweb3.ccbp.tech',
      githubLink: '#',
      status: 'Live',
    },
    {
      id: 4,
      title: 'Personal Portfolio',
      description:
        'Responsive portfolio website showcasing projects, skills, and experience with modern design and smooth animations.',
      image: '💼',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React.js',
        'Responsive Design',
        'Node Js',
      ],
      features: [
        'Fully responsive design',
        'Modern UI/UX',
        'Smooth animations',
        'Project showcase',
        'Contact integration',
      ],
      liveLink:
        'https://srikanthportfoliodesigning.s3.eu-north-1.amazonaws.com/index.html',
      githubLink: '#',
      status: 'Live',
    },
  ]

  const ProjectCard = ({project}) => (
    <div className="project-card">
      <div className="project-header">
        <div className="project-image">
          <span>{project.image}</span>
        </div>
        <div className="project-status">
          <span className={`status ${project.status.toLowerCase()}`}>
            {project.status}
          </span>
        </div>
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-features">
          <h4>Key Features:</h4>
          <ul>
            {project.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="technologies">
          <h4>Technologies Used:</h4>
          <div className="tech-tags">
            {project.technologies.map((tech, index) => (
              <span key={index} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="project-links">
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn live-demo"
        >
          Live Demo
        </a>
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn source-code"
        >
          Source Code
        </a>
      </div>
    </div>
  )

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <p className="projects-intro">
          Here are some of my key projects that demonstrate my skills in
          full-stack development, responsive design, and modern web
          technologies.
        </p>

        <div className="projects-grid">
          {projectsData.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="projects-cta">
          <h3>Interested in seeing more?</h3>
          <p>
            Check out my GitHub profile for additional projects and code
            samples.
          </p>
          <a
            href="https://github.com/LakshmiSreekanth"
            target="_blank"
            rel="noopener noreferrer"
            className="btn github-btn"
          >
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
