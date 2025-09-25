import React, {useState} from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = e => {
    e.preventDefault()
    // Here you would typically send the form data to a backend
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'srikanthsrikanth38004@gmail.com',
      link: 'mailto:srikanthsrikanth38004@gmail.com',
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91 9014751223',
      link: 'tel:+919014751223',
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Nandyal, Andhra Pradesh - 518501',
      link: '#',
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Lakshmi Sreekanth',
      link: 'https://www.linkedin.com/in/m-lakshmi-sreekanth-0292802a9',
    },
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <p className="contact-intro">
          I'm always open to discussing new opportunities, interesting projects,
          or just having a chat about technology. Feel free to reach out!
        </p>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>Feel free to reach out through any of these platforms:</p>

            <div className="contact-methods">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className="contact-item"
                  target={item.link.startsWith('http') ? '_blank' : '_self'}
                  rel={
                    item.link.startsWith('http') ? 'noopener noreferrer' : ''
                  }
                >
                  <div className="contact-icon">
                    <span>{item.icon}</span>
                  </div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="social-links">
              <h4>Follow me on:</h4>
              <div className="social-icons">
                <a
                  href="https://github.com/LakshmiSreekanth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span>🐱</span> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/m-lakshmi-sreekanth-0292802a9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <span>💼</span> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>Send me a message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Lakshmi Sreekanth Mekala. All rights reserved.</p>
          <p>Built with ❤️ using React.js</p>
        </div>
      </footer>
    </section>
  )
}

export default Contact
