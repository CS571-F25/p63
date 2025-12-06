import React, { useState, useEffect } from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { museums } from '../data/paintings';

function StatsCounter() {
    const [animatedStats, setAnimatedStats] = useState({
        museums: 0,
        paintings: 0,
        continents: 0
    });

    const totalMuseums = museums.length;
    const totalPaintings = museums.reduce((acc, m) => acc + m.paintings.length, 0);
    const totalContinents = [...new Set(museums.map(m => m.continent))].length;

    useEffect(() => {
        const duration = 1000; // Animation duration in ms
        const steps = 30;
        const interval = duration / steps;

        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setAnimatedStats({
                museums: Math.floor(totalMuseums * progress),
                paintings: Math.floor(totalPaintings * progress),
                continents: Math.floor(totalContinents * progress)
            });

            if (currentStep >= steps) {
                clearInterval(timer);
                setAnimatedStats({
                    museums: totalMuseums,
                    paintings: totalPaintings,
                    continents: totalContinents
                });
            }
        }, interval);

        return () => clearInterval(timer);
    }, [totalMuseums, totalPaintings, totalContinents]);

    const stats = [
        {
            icon: 'bi-building',
            value: animatedStats.museums,
            label: 'Museums',
            color: 'text-primary'
        },
        {
            icon: 'bi-palette',
            value: animatedStats.paintings,
            label: 'Paintings',
            color: 'text-warning'
        },
        {
            icon: 'bi-globe',
            value: animatedStats.continents,
            label: 'Continents',
            color: 'text-success'
        }
    ];

    return (
        <Card className="border-0 bg-light mb-5">
            <Card.Body className="py-4">
                <Row className="text-center">
                    {stats.map((stat, index) => (
                        <Col key={index} xs={4}>
                            <div className={`display-6 ${stat.color} mb-2`}>
                                <i className={`bi ${stat.icon}`} aria-hidden="true"></i>
                            </div>
                            <div className="display-6 fw-bold" aria-live="polite">
                                {stat.value}
                            </div>
                            <div className="text-muted small">{stat.label}</div>
                        </Col>
                    ))}
                </Row>
            </Card.Body>
        </Card>
    );
}

export default StatsCounter;
