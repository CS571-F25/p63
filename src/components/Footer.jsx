import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';


function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-light py-4 mt-auto">
            <Container>
                <Row className="align-items-center">
                    <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
                        <a href="#/" className="text-decoration-none">
                            <span className="text-warning fw-bold">Famous</span>
                            <span className="text-light"> Paintings</span>
                        </a>
                    </Col>
                    <Col md={4} className="text-center mb-3 mb-md-0">
                        <nav aria-label="Footer navigation">
                            <a href="#/" className="text-light text-decoration-none me-3">Home</a>
                            <a href="#/about" className="text-light text-decoration-none me-3">About</a>
                            <a href="#/bookmarks" className="text-light text-decoration-none">Bookmarks</a>
                        </nav>
                    </Col>
                    <Col md={4} className="text-center text-md-end">
                        <small className="text-muted">
                            &copy; {currentYear} Famous Paintings
                        </small>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;
