import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { museums } from '../data/paintings';
import ThemeToggle from './ThemeToggle';

function Navigation() {
    const continents = [...new Set(museums.map(m => m.continent))];
    const location = useLocation();

    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="mb-4 shadow-sm custom-navbar">
            <Container>
                <Navbar.Brand href="#/" className="fw-bold text-uppercase tracking-wider">
                    <span className="text-warning">Famous</span> Paintings
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" aria-label="Toggle navigation menu" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#/" className={location.pathname === '/' && !location.search ? 'active' : ''}>
                            Home
                        </Nav.Link>
                        <NavDropdown title="Continents" id="basic-nav-dropdown">
                            {continents.map(continent => (
                                <NavDropdown.Item key={continent} href={`#/?continent=${continent}`}>
                                    {continent}
                                </NavDropdown.Item>
                            ))}
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#/">All Museums</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#/about" className={location.pathname === '/about' ? 'active' : ''}>
                            About
                        </Nav.Link>
                        <Nav.Link href="#/bookmarks" className={location.pathname === '/bookmarks' ? 'active' : ''}>
                            Bookmarks
                        </Nav.Link>
                        <ThemeToggle />
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;
