import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import Layout from "../common/Layout";

const Testing = () => {
  return (
    <Layout>
        <Container
        fluid
        className="d-flex align-items-start justify-content-center py-5"
        style={{
            minHeight: "100vh",
            paddingTop: "70px", // slightly upper on mobile
        }}
        >
        <Card
            className="p-3 shadow-sm border-0"
            style={{
            maxWidth: "480px", // smaller width for cleaner look
            width: "100%",
            borderRadius: "15px",
            }}
        >
            <h4 className="text-center mb-3 fw-bold">Get in Touch</h4>
            <Form>
            {/* Row 1: Name + Email */}
            <Row className="g-2">
                <Col xs={12} md={6}>
                <Form.Group controlId="formName">
                    <Form.Label className="fw-semibold small">Name</Form.Label>
                    <Form.Control
                    type="text"
                    placeholder="Your name"
                    required
                    className="py-1"
                    />
                </Form.Group>
                </Col>
                <Col xs={12} md={6}>
                <Form.Group controlId="formEmail">
                    <Form.Label className="fw-semibold small">Email</Form.Label>
                    <Form.Control
                    type="email"
                    placeholder="Your email"
                    required
                    className="py-1"
                    />
                </Form.Group>
                </Col>
            </Row>

            {/* Row 2: Message */}
            <Row className="mt-2">
                <Col>
                <Form.Group controlId="formMessage">
                    <Form.Label className="fw-semibold small">Message</Form.Label>
                    <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Write your message..."
                    required
                    className="py-1"
                    />
                </Form.Group>
                </Col>
            </Row>

            {/* Button */}
            <div className="text-center mt-3">
                <Button
                variant="primary"
                type="submit"
                className="px-4 py-1 fw-semibold"
                style={{ fontSize: "0.9rem" }}
                >
                Send
                </Button>
            </div>
            </Form>
        </Card>
        </Container>
    </Layout>
  );
};

export default Testing;