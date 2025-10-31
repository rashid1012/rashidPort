import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-light text-center text-lg-start border-top mt-2">
      <Container className="py-4">
        <Row className="align-items-center">
          <Col lg={6} md={12} className="mb-3 mb-lg-0">
            <h5 className="fw-bold mb-2" style={{ color: "#FF2D20" }}>
              rashidPortfolio
            </h5>
            <p className="text-muted mb-0">
              Passionate Web Developer | React & Laravel Enthusiast
            </p>
          </Col>

          <Col lg={6} md={12}>
            <div className="d-flex justify-content-center justify-content-lg-end gap-3">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted text-decoration-none"
              >
                GitHub
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted text-decoration-none"
              >
                LinkedIn
              </a>
              <a
                href="mailto:md394950@email.com"
                className="text-muted text-decoration-none"
              >
                Email
              </a>
            </div>
          </Col>
        </Row>

        <hr />

        <p className="text-muted small mb-0 text-center">
          © {new Date().getFullYear()} Rashid. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;