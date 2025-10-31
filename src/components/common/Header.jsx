import React from "react";
import { Button, Container, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <Navbar bg="white" expand="lg" fixed="top" className="shadow-sm py-2">
        <Container className="d-flex justify-content-between align-items-center">
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 laravel-red">
            rashid<span className="text-dark">.</span>
          </Navbar.Brand>
          <Button
            as={Link}
            to="/contact"  // ← React Router ke route path
            variant="outline-primary"
            className="rounded-pill px-3 py-2 fw-semibold"
          >
            Contact
          </Button>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
