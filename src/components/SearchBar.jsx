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
                <InputGroup.Text className="bg-white border-end-0">
                    <i className="bi bi-search text-muted" aria-hidden="true"></i>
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
