import React from "react";
import { Container, Button } from "react-bootstrap";

const Hero = () => {
  return (
    <Container
      fluid
      className="vh-100 d-flex flex-column align-items-center justify-content-center text-center bg-light text-dark px-4"
    >
      <h1 className="display-4 fw-bold mb-3">
        Hi, I'm <span style={{ color: "#FF2D20" }}>Muhammad Rashid</span>
      </h1>

      <h4 className="text-secondary mb-4">PHP Laravel Developer</h4>

      <p className="lead mb-5">
        I build scalable and high-performance APIs with Laravel, focusing on
        clean code, security, and seamless integrations.
      </p>

      <div>
        <Button
          size="lg"
          style={{
            backgroundColor: "#FF2D20",
            border: "none",
          }}
          className="me-3 mb-2"
        >
          Hire Me
        </Button>

        <Button
          size="lg"
          variant="outline-dark"
          className="mb-2"
          style={{
            borderColor: "#FF2D20",
            color: "#FF2D20",
          }}
        >
          View Projects
        </Button>
      </div>
    </Container>
  );
};

export default Hero;
