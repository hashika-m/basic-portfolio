import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import profile from './assets/img2.jpeg'
import './App.css'

const App = () => {
  return (
    <div style={{ background: "#0a0f1c", color: "white" }}>

      {/* Navbar */}
      <Navbar expand="lg" fixed="top" variant="dark" style={{ background: "#0a0f1c" }}>
        <Container>
          <Navbar.Brand style={{ color: "#7c3aed", fontWeight: "bold" }}>
            HASHIKA
          </Navbar.Brand>

          {/* Hamburger Button */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          {/* Collapsible Menu */}
          <Navbar.Collapse id="basic-navbar-nav" className='text-white'>
            <Nav className="ms-auto">
              <Nav.Link href="#home" style={{ color: "white" }}>Home</Nav.Link>
              <Nav.Link href="#about" style={{ color: "white" }}>About</Nav.Link>
              <Nav.Link href="#skills" style={{ color: "white" }}>Skills</Nav.Link>
              <Nav.Link href="#projects" style={{ color: "white" }}>Projects</Nav.Link>
              <Nav.Link href="#contact" style={{ color: "white" }}>Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>

        </Container>
      </Navbar>

      {/* Hero */}
      <section id="home" className="hero-section">
        <div className="hero-bg"></div>

        <Container className="text-center hero-content">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: "3rem", fontWeight: "bold" }}
          >
            Hi, I'm <span className="highlight">Hashika</span>
          </motion.h1>

          <p className="subtext">Full Stack Developer | MERN Stack</p>
          <p className="subtext-light">
            Building scalable and modern web applications
          </p>
        </Container>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "80px 0" }}>
        <Container>
          <h2 className="text-center ">About Me</h2>
          <Row className="align-items-center">
            <Col sm={4} className="d-flex justify-content-center mb-4 mb-sm-0">
              <img
                src={profile}
                className="img-fluid rounded shadow"
                style={{ height: '300px', width: '250px', objectFit: 'cover' }}
              />
            </Col>
            <Col sm={8}>
              <p style={{ color: "#d4d4d8", textAlign: 'justify' }}>
                I am a passionate Full Stack Developer with a strong academic background in Physics. I specialize in building responsive and scalable web applications using modern technologies like React, Node.js, and MongoDB.
                With hands-on experience in developing real-world projects such as e-commerce platforms, social media apps, and productivity tools, I enjoy solving problems and creating user-friendly digital solutions.
                I am continuously learning and improving my skills to build efficient, high-quality applications and contribute effectively to innovative teams.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Skills */}
      <section id="skills" style={{ padding: "80px 0", background: "#020617" }}>
        <Container>
          <h2 className="text-center mb-4">Skills</h2>
          <Row>
            {[
              "HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "MySQL", "Bootstrap", "Postman", "GitHub"
            ].map((skill, i) => (
              <Col md={3} key={i} className="mb-3">
                <Card className="text-center p-3" style={{ background: "#111827", border: "1px solid #7c3aed" }}>
                  <span style={{ color: "white" }}>{skill}</span>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Projects */}
      <section id="projects" style={{ padding: "80px 0" }}>
        <Container>
          <h2 className="text-center mb-5">Projects</h2>

          <Row>

            {/* Project 1 */}
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="project-card">
                <h5 className="project-title">Social Media App</h5>

                <p><strong>Tech:</strong></p>
                <p>React, Node, Express, HTML, Tailwind CSS, MongoDB</p>

                <p className="project-desc">
                  A full-stack social media application built using the MERN stack, featuring secure user authentication,
                  dynamic news feed, and real-time interactions. Users can create and manage posts, engage through comments,
                  likes, and manage profiles.
                </p>
              </div>
            </Col>

            {/* Project 2 */}
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="project-card">
                <h5 className="project-title">Movie Rating App</h5>

                <p><strong>Tech:</strong></p>
                <p>React JS, React Hooks, React Router, CSS, OMDb API</p>

                <p className="project-desc">
                  Developed an API-driven dynamic movie web app with movie cards, search filters, and detailed pages
                  including a 5-star rating system using React Hooks.
                </p>
              </div>
            </Col>

            {/* Project 3 */}
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="project-card">
                <h5 className="project-title">Shopping Cart</h5>

                <p><strong>Tech:</strong></p>
                <p>React, JavaScript, HTML, CSS</p>

                <p className="project-desc">
                  Developed a shopping cart application using React with component-based architecture, enabling product
                  display, item selection, and dynamic UI updates.
                </p>
              </div>
            </Col>

            {/* Project 4 */}
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="project-card">
                <h5 className="project-title">Income-Expense Tracker</h5>

                <p><strong>Tech:</strong></p>
                <p>HTML, CSS, JavaScript (DOM), Local Storage</p>

                <p className="project-desc">
                  Built a dynamic expense tracker with add/delete features and automatic balance calculations using
                  Local Storage for persistent data.
                </p>
              </div>
            </Col>

            {/* Project 5 */}
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="project-card">
                <h5 className="project-title">Recipe App-Backend</h5>

                <p><strong>Tech:</strong></p>
                <p>Node.js, Express, MongoDB, Postman</p>

                <p className="project-desc">
                  Implemented CRUD operations and backend logic to manage recipe data, making it ready for frontend integration.
                </p>
              </div>
            </Col>

            {/* Project 6 */}
            <Col xs={12} md={6} lg={4} className="mb-4">
              <div className="project-card">
                <h5 className="project-title">GoTravel</h5>

                <p><strong>Tech:</strong></p>
                <p>HTML, CSS | HTML, Tailwind CSS | HTML, Bootstrap</p>

                <p className="project-desc">
                  Designed a responsive travel landing page using Tailwind CSS, focusing on clean UI, layout performance,
                  and responsiveness across devices.
                </p>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <Container className="text-center">
          <h2 className="contact-title">Contact</h2>

          <p className="contact-item">
            Email: <span>hashika0302@gmail.com</span>
          </p>

          <p className="contact-item">
            GitHub: <span>https://github.com/hashika-m</span>
          </p>

          <p className="contact-item">
            LinkedIn: <span>www.LinkedIn.com/in/hashika-m</span>
          </p>
        </Container>
      </section>

      <footer className="text-center p-3" style={{ color: "#71717a" }}>
        © 2026 Hashika | Full Stack Developer
      </footer>

    </div>
  )
}

export default App