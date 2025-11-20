import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router';
import { museums } from '../data/paintings';

function Navigation() {
    const continents = [...new Set(museums.map(m => m.continent))];

    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="mb-4 shadow-sm custom-navbar">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold text-uppercase tracking-wider">
                    <span className="text-warning">Famous</span> Paintings
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <NavDropdown title="Continents" id="basic-nav-dropdown">
                            {continents.map(continent => (
                                <NavDropdown.Item key={continent} as={Link} to={`/?continent=${continent}`}>
                                    {continent}
                                </NavDropdown.Item>
                            ))}
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/">All Museums</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link as={Link} to="/bookmarks">Bookmarks</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;
