import React from 'react';
import { useParams, Link } from 'react-router';
import { Container, Row, Col, Card, Breadcrumb, Button } from 'react-bootstrap';
import { museums } from '../data/paintings';

function MuseumPage() {
    const { id } = useParams();
    const museum = museums.find(m => m.id === id);

    if (!museum) {
        return <Container className="py-5 text-center"><h2>Museum not found</h2><Link to="/">Go Home</Link></Container>;
    }

    return (
        <Container className="py-5">
            <Breadcrumb className="mb-4">
                <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Home</Breadcrumb.Item>
                <Breadcrumb.Item active>{museum.name}</Breadcrumb.Item>
            </Breadcrumb>

            <div className="mb-5 p-5 bg-light rounded-3 shadow-sm" style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url(${museum.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <h1 className="display-4 fw-bold">{museum.name}</h1>
                <p className="lead mb-0">{museum.location}</p>
                <hr className="my-4" />
                <p>{museum.description}</p>
            </div>

            <h3 className="mb-4 border-bottom pb-2">Collection Highlights</h3>
            <Row xs={1} md={2} lg={3} className="g-4">
                {museum.paintings.map(painting => (
                    <Col key={painting.id}>
                        <Card className="h-100 shadow-sm border-0 hover-card">
                            <div className="overflow-hidden">
                                <Card.Img
                                    variant="top"
                                    src={painting.image}
                                    alt={painting.title}
                                    style={{ height: '250px', objectFit: 'cover' }}
                                    className="card-img-zoom"
                                />
                            </div>
                            <Card.Body>
                                <Card.Title>{painting.title}</Card.Title>
                                <Card.Subtitle className="mb-2 text-muted">{painting.artist}, {painting.year}</Card.Subtitle>
                                <Link to={`/painting/${painting.id}`} className="btn btn-dark btn-sm mt-2 stretched-link">
                                    View Details
                                </Link>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default MuseumPage;
