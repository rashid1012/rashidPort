import React from 'react'
import { Container } from 'react-bootstrap'

const About = () => {
  return (
    <Container
      fluid
      className="vh-100 d-flex flex-column align-items-center justify-content-center text-center bg-light text-dark px-4"
    >
      <h2
        className="fw-bold mb-4"
        style={{ color: "#FF2D20", fontSize: "2.5rem" }}
      >
        About Me
      </h2>

      <p className="lead mb-4" style={{ maxWidth: "700px" }}>
        I'm <span style={{ color: "#FF2D20", fontWeight: "600" }}>Muhammad Rashid</span>,
        a passionate <strong>Laravel API Developer</strong> who loves crafting clean,
        scalable, and efficient backend systems. I focus on writing maintainable code,
        integrating modern frontend technologies, and ensuring seamless API performance.
      </p>

      <p className="text-secondary mb-5" style={{ maxWidth: "700px" }}>
        I enjoy solving real-world problems through code and collaborating with teams
        to build products that make an impact. When I'm not coding, you’ll find me
        exploring new technologies or improving my development workflow.
      </p>

      <button
        className="btn btn-lg text-light"
        style={{
          backgroundColor: "#FF2D20",
          border: "none",
          borderRadius: "30px",
          padding: "10px 30px",
        }}
      >
        Let's Connect
      </button>
    </Container>
  )
}

export default About