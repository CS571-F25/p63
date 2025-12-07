import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';


import { museums } from '../data/paintings';
import PaintingCard from './PaintingCard';

function Bookmarks() {
    const [bookmarks, setBookmarks] = useState([]);

    // Flatten paintings for easy lookup
    const allPaintings = museums.flatMap(m => m.paintings.map(p => ({ ...p, museumId: m.id, museumName: m.name })));

    useEffect(() => {
        const storedBookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
        // Map stored bookmarks to fresh data
        const freshBookmarks = storedBookmarks.map(stored => {
            const fresh = allPaintings.find(p => p.id === stored.id);
            return fresh || stored; // Fallback to stored if not found (shouldn't happen)
        });
        setBookmarks(freshBookmarks);
    }, []);

    const removeBookmark = (id) => {
        const updatedBookmarks = bookmarks.filter(b => b.id !== id);
        setBookmarks(updatedBookmarks);
        // We still save to localStorage, but we only really need the IDs
        // For compatibility, we'll save the filtered list
        const storedBookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
        const newStored = storedBookmarks.filter(b => b.id !== id);
        localStorage.setItem('bookmarks', JSON.stringify(newStored));
    };

    return (
        <Container className="py-5">
            <h1 className="display-4 fw-bold mb-4">My Collection</h1>

            {bookmarks.length === 0 ? (
                <Alert variant="info" className="text-center py-5">
                    <h2>Your collection is empty</h2>
                    <p>Start exploring museums and bookmark your favorite paintings!</p>
                    <a href="#/" className="btn btn-primary mt-3">Start Exploring</a>
                </Alert>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {bookmarks.map(painting => (
                        <Col key={painting.id}>
                            <PaintingCard
                                painting={painting}
                                showRemove={true}
                                onRemove={removeBookmark}
                            />
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}

export default Bookmarks;
