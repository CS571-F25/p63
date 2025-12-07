import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';

function SearchBar({ onSearch, placeholder = "Search paintings or museums..." }) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    const handleClear = () => {
        setQuery('');
        onSearch('');
    };

    return (
        <Form onSubmit={handleSubmit} className="mb-4" role="search" aria-label="Search paintings and museums">
            <InputGroup>
                <InputGroup.Text className="border-end-0" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--color-text-light)' }}>
                    <i className="bi bi-search" style={{ color: 'var(--color-text-light)' }} aria-hidden="true"></i>
                </InputGroup.Text>
                <Form.Control
                    type="search"
                    placeholder={placeholder}
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        onSearch(e.target.value);
                    }}
                    className="border-start-0"
                    style={{ borderColor: 'var(--color-text-light)' }}
                    aria-label="Search query"
                />
                {query && (
                    <Button
                        variant="outline-secondary"
                        onClick={handleClear}
                        aria-label="Clear search"
                    >
                        <i className="bi bi-x-lg" aria-hidden="true"></i>
                    </Button>
                )}
            </InputGroup>
        </Form>
    );
}

export default SearchBar;
