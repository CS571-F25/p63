import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router';
import { museums } from '../data/paintings';

function Home() {
    const [searchParams] = useSearchParams();
    const continentFilter = searchParams.get('continent');

    const filteredMuseums = continentFilter
        ? museums.filter(m => m.continent === continentFilter)
        : museums;

    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <h1 className="display-4 fw-bold mb-3">Explore World Museums</h1>
                <p className="lead text-muted">Discover famous paintings from the world's most renowned galleries.</p>
                {continentFilter && (
                    <Badge bg="info" className="fs-6">
                        Filtered by: {continentFilter}
                        <Link to="/" className="ms-2 text-white text-decoration-none">&times;</Link>
                    </Badge>
                )}
            </div>

            <Row xs={1} md={2} lg={3} className="g-4">
                {filteredMuseums.map(museum => (
                    <Col key={museum.id}>
                        <Card className="h-100 shadow-sm hover-card border-0">
                            <div className="overflow-hidden">
                                <Card.Img
                                    variant="top"
                                    src={museum.image}
                                    alt={museum.name}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                    className="card-img-zoom"
                                />
                            </div>
                            <Card.Body>
                                <Card.Title>{museum.name}</Card.Title>
                                <Card.Subtitle className="mb-2 text-muted small">
                                    <i className="bi bi-geo-alt-fill me-1"></i>{museum.location}
                                </Card.Subtitle>
                                <Card.Text className="text-secondary small">
                                    {museum.description}
                                </Card.Text>
                            </Card.Body>
                            <Card.Footer className="bg-white border-0 pt-0">
                                <Link to={`/museum/${museum.id}`} className="btn btn-outline-dark w-100 stretched-link">
                                    View Collection
                                </Link>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default Home;