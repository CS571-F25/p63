import React, { useState, useMemo } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { museums } from '../data/paintings';
import SearchBar from './SearchBar';
import StatsCounter from './StatsCounter';

function Home() {
    const [searchParams] = useSearchParams();
    const continentFilter = searchParams.get('continent');
    const [searchQuery, setSearchQuery] = useState('');

    // Get all paintings with museum info for search
    const allPaintings = useMemo(() =>
        museums.flatMap(m => m.paintings.map(p => ({
            ...p,
            museumId: m.id,
            museumName: m.name,
            continent: m.continent
        }))),
        []
    );

    // Filter museums based on continent and search
    const filteredMuseums = useMemo(() => {
        let result = museums;

        if (continentFilter) {
            result = result.filter(m => m.continent === continentFilter);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(m =>
                m.name.toLowerCase().includes(query) ||
                m.location.toLowerCase().includes(query) ||
                m.paintings.some(p =>
                    p.title.toLowerCase().includes(query) ||
                    p.artist.toLowerCase().includes(query)
                )
            );
        }

        return result;
    }, [continentFilter, searchQuery]);

    // Filter paintings based on search (for painting results)
    const filteredPaintings = useMemo(() => {
        if (!searchQuery.trim()) return [];

        const query = searchQuery.toLowerCase();
        return allPaintings.filter(p =>
            p.title.toLowerCase().includes(query) ||
            p.artist.toLowerCase().includes(query)
        );
    }, [searchQuery, allPaintings]);

    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <h1 className="display-4 fw-bold mb-3">Explore World Museums</h1>
                <p className="lead text-muted">Discover famous paintings from the world's most renowned galleries.</p>
                {continentFilter && (
                    <Badge bg="info" className="fs-6">
                        Filtered by: {continentFilter}
                        <a href="#/" className="ms-2 text-white text-decoration-none" aria-label="Clear continent filter">&times;</a>
                    </Badge>
                )}
            </div>

            <StatsCounter />

            <SearchBar onSearch={handleSearch} placeholder="Search museums, paintings, or artists..." />

            {/* Show painting results if searching */}
            {searchQuery && filteredPaintings.length > 0 && (
                <div className="mb-5">
                    <h2 className="h4 mb-3">
                        <i className="bi bi-palette me-2" aria-hidden="true"></i>
                        Paintings ({filteredPaintings.length})
                    </h2>
                    <Row xs={1} md={2} lg={4} className="g-3">
                        {filteredPaintings.map(painting => (
                            <Col key={painting.id}>
                                <Card className="h-100 shadow-sm border-0">
                                    <Card.Img
                                        variant="top"
                                        src={painting.image}
                                        alt={painting.title}
                                        style={{ height: '150px', objectFit: 'cover' }}
                                    />
                                    <Card.Body className="p-3">
                                        <Card.Title className="h6 mb-1">{painting.title}</Card.Title>
                                        <Card.Subtitle className="text-muted small mb-2">{painting.artist}</Card.Subtitle>
                                        <a href={`#/painting/${painting.id}`} className="btn btn-outline-dark btn-sm w-100 stretched-link">
                                            View
                                        </a>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            )}

            {/* Museum results */}
            <h2 className={searchQuery ? "h4 mb-3" : "visually-hidden"}>
                {searchQuery && <><i className="bi bi-building me-2" aria-hidden="true"></i>Museums ({filteredMuseums.length})</>}
            </h2>

            {filteredMuseums.length === 0 ? (
                <div className="text-center py-5">
                    <i className="bi bi-search display-1 text-muted mb-3 d-block" aria-hidden="true"></i>
                    <h3>No results found</h3>
                    <p className="text-muted">Try a different search term or <a href="#/">view all museums</a>.</p>
                </div>
            ) : (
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
                                        <i className="bi bi-geo-alt-fill me-1" aria-hidden="true"></i>{museum.location}
                                    </Card.Subtitle>
                                    <Card.Text className="text-secondary small">
                                        {museum.description}
                                    </Card.Text>
                                </Card.Body>
                                <Card.Footer className="bg-white border-0 pt-0">
                                    <a href={`#/museum/${museum.id}`} className="btn btn-outline-dark w-100 stretched-link">
                                        View Collection
                                    </a>
                                </Card.Footer>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}

export default Home;