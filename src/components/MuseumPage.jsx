import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Breadcrumb } from 'react-bootstrap';
import { museums } from '../data/paintings';
import PaintingCard from './PaintingCard';
import ShareButton from './ShareButton';

function MuseumPage() {
    const { id } = useParams();
    const museum = museums.find(m => m.id === id);

    if (!museum) {
        return <Container className="py-5 text-center"><h2>Museum not found</h2><a href="#/" className="btn btn-primary">Go Home</a></Container>;
    }

    return (
        <Container className="py-5">
            <Breadcrumb className="mb-4">
                <Breadcrumb.Item href="#/">Home</Breadcrumb.Item>
                <Breadcrumb.Item active>{museum.name}</Breadcrumb.Item>
            </Breadcrumb>

            <div className="mb-5 p-5 bg-light rounded-3 shadow-sm" style={{
                backgroundImage: `linear-gradient(var(--overlay-color), var(--overlay-color)), url(${museum.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <div className="d-flex justify-content-between align-items-start">
                    <div>
                        <h1 className="display-4 fw-bold">{museum.name}</h1>
                        <p className="lead mb-0">{museum.location}</p>
                    </div>
                    <ShareButton text="Share Museum" />
                </div>
                <hr className="my-4" />
                <p>{museum.description}</p>
            </div>

            <h2 className="mb-4 border-bottom pb-2">Collection Highlights</h2>
            <Row xs={1} md={2} lg={3} className="g-4">
                {museum.paintings.map(painting => (
                    <Col key={painting.id}>
                        <PaintingCard painting={painting} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default MuseumPage;
