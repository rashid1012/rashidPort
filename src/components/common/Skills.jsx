import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const Skills = () => {
  return (
    <Container fluid className="py-5 bg-light text-dark text-center">
      {/* Heading */}
      <h2
        className="fw-bold mb-5"
        style={{ color: "#FF2D20", fontSize: "2.5rem" }}
      >
        Skills
      </h2>

      {/* Skill Categories */}
      <Row className="justify-content-center px-3 px-md-5">
        {/* Frontend */}
        <Col md={4} className="mb-4">
          <Card
            className="h-100 shadow-sm border-0"
            style={{ borderRadius: "20px" }}
          >
            <Card.Body>
              <Card.Title className="fw-bold mb-3" style={{ color: "#FF2D20" }}>
                Frontend
              </Card.Title>
              <Card.Text className="text-secondary">
                I create responsive and dynamic UI using:
              </Card.Text>
              <ul className="list-unstyled mt-3">
                <li>⚡ React JS</li>
                <li>⚡ React Bootstrap</li>
                <li>⚡ JavaScript (ES6+)</li>
                <li>⚡ HTML5 / CSS3</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

        {/* Backend */}
        <Col md={4} className="mb-4">
          <Card
            className="h-100 shadow-sm border-0"
            style={{ borderRadius: "20px" }}
          >
            <Card.Body>
              <Card.Title className="fw-bold mb-3" style={{ color: "#FF2D20" }}>
                Backend
              </Card.Title>
              <Card.Text className="text-secondary">
                Powerful APIs & backend services using:
              </Card.Text>
              <ul className="list-unstyled mt-3">
                <li>⚙️ PHP</li>
                <li>⚙️ Laravel</li>
                <li>⚙️ RESTful APIs</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

        {/* Database */}
        <Col md={4} className="mb-4">
          <Card
            className="h-100 shadow-sm border-0"
            style={{ borderRadius: "20px" }}
          >
            <Card.Body>
              <Card.Title className="fw-bold mb-3" style={{ color: "#FF2D20" }}>
                Database
              </Card.Title>
              <Card.Text className="text-secondary">
                I manage and design efficient databases with:
              </Card.Text>
              <ul className="list-unstyled mt-3">
                <li>🧠 MySQL</li>
                <li>🧠 Eloquent ORM</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Skills;
