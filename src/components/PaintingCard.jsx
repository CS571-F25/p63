import React from 'react';
import { Card, Button } from 'react-bootstrap';

function PaintingCard({ painting, showRemove = false, onRemove }) {
    return (
        <Card className="h-100 shadow-sm border-0 hover-card">
            <div className="position-relative overflow-hidden">
                <Card.Img
                    variant="top"
                    src={painting.image}
                    alt={painting.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                    className="card-img-zoom"
                />
                {showRemove && (
                    <Button
                        variant="danger"
                        size="sm"
                        className="position-absolute top-0 end-0 m-2 rounded-circle"
                        onClick={() => onRemove(painting.id)}
                        aria-label={`Remove ${painting.title} from bookmarks`}
                    >
                        <i className="bi bi-x-lg" aria-hidden="true"></i>
                    </Button>
                )}
            </div>
            <Card.Body className="d-flex flex-column">
                <Card.Title className="h6 mb-1">{painting.title}</Card.Title>
                <Card.Subtitle className="small mb-2">{painting.artist}</Card.Subtitle>
                {painting.year && <Card.Text className="small mb-3">{painting.year}</Card.Text>}

                <div className="mt-auto">
                    {showRemove ? (
                        <a href={`#/painting/${painting.id}`} className="btn btn-outline-dark w-100 stretched-link">
                            View Again
                        </a>
                    ) : (
                        <a href={`#/painting/${painting.id}`} className="btn btn-outline-dark btn-sm w-100 stretched-link">
                            View Details
                        </a>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}

export default PaintingCard;
