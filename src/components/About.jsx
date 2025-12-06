import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';


function About() {
    return (
        <Container className="py-5">
            <Row className="mb-5">
                <Col lg={8} className="mx-auto text-center">
                    <h1 className="display-4 fw-bold mb-4">About Famous Paintings</h1>
                    <p className="lead text-muted">
                        Discover masterpieces from the world's greatest museums, all in one place.
                    </p>
                </Col>
            </Row>

            <Row className="g-4 mb-5">
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm text-center p-4">
                        <Card.Body>
                            <div className="display-4 text-warning mb-3">
                                <i className="bi bi-building" aria-hidden="true"></i>
                            </div>
                            <h2 className="h5 fw-bold">4 Museums</h2>
                            <p className="text-muted mb-0">
                                Explore collections from renowned institutions across the globe.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm text-center p-4">
                        <Card.Body>
                            <div className="display-4 text-warning mb-3">
                                <i className="bi bi-palette" aria-hidden="true"></i>
                            </div>
                            <h2 className="h5 fw-bold">6 Masterpieces</h2>
                            <p className="text-muted mb-0">
                                View iconic works from Leonardo, Van Gogh, Hokusai, and more.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm text-center p-4">
                        <Card.Body>
                            <div className="display-4 text-warning mb-3">
                                <i className="bi bi-globe" aria-hidden="true"></i>
                            </div>
                            <h2 className="h5 fw-bold">3 Continents</h2>
                            <p className="text-muted mb-0">
                                From Europe to Asia to North America, art knows no boundaries.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="mb-5">
                <Col lg={10} className="mx-auto">
                    <Card className="border-0 bg-light">
                        <Card.Body className="p-5">
                            <h2 className="fw-bold mb-4">Our Mission</h2>
                            <p className="mb-4">
                                Famous Paintings was created to make art more accessible to everyone.
                                We believe that great art should be available to anyone with an internet
                                connection, regardless of their location or ability to travel.
                            </p>
                            <p className="mb-4">
                                Our platform allows you to explore world-famous paintings, learn about
                                their history and significance, and engage with other art enthusiasts
                                through our comment and discussion features.
                            </p>
                            <p className="mb-0">
                                Whether you're an art student, a curious beginner, or a seasoned
                                connoisseur, we hope you'll find something to inspire you here.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col lg={10} className="mx-auto">
                    <h2 className="fw-bold mb-4 text-center">Features</h2>
                    <Row className="g-4">
                        <Col md={6}>
                            <div className="d-flex">
                                <div className="flex-shrink-0">
                                    <div className="bg-warning text-dark rounded-circle p-3 me-3">
                                        <i className="bi bi-star-fill" aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="h6 fw-bold">Bookmark Favorites</h3>
                                    <p className="text-muted small mb-0">
                                        Save your favorite paintings to your personal collection for easy access later.
                                    </p>
                                </div>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className="d-flex">
                                <div className="flex-shrink-0">
                                    <div className="bg-warning text-dark rounded-circle p-3 me-3">
                                        <i className="bi bi-chat-dots-fill" aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="h6 fw-bold">Join the Discussion</h3>
                                    <p className="text-muted small mb-0">
                                        Share your thoughts and interpretations with other art lovers.
                                    </p>
                                </div>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className="d-flex">
                                <div className="flex-shrink-0">
                                    <div className="bg-warning text-dark rounded-circle p-3 me-3">
                                        <i className="bi bi-funnel-fill" aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="h6 fw-bold">Filter by Continent</h3>
                                    <p className="text-muted small mb-0">
                                        Easily explore museums by geographic region.
                                    </p>
                                </div>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className="d-flex">
                                <div className="flex-shrink-0">
                                    <div className="bg-warning text-dark rounded-circle p-3 me-3">
                                        <i className="bi bi-phone-fill" aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="h6 fw-bold">Mobile Friendly</h3>
                                    <p className="text-muted small mb-0">
                                        Access the gallery from any device, anywhere.
                                    </p>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <Row className="mt-5">
                <Col className="text-center">
                    <a href="#/" className="btn btn-dark btn-lg">
                        <i className="bi bi-arrow-left me-2" aria-hidden="true"></i>
                        Start Exploring
                    </a>
                </Col>
            </Row>
        </Container>
    );
}

export default About;
