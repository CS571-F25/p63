import React from 'react';
import { Modal, Image } from 'react-bootstrap';

function ZoomModal({ show, onHide, image, title }) {
    return (
        <Modal
            show={show}
            onHide={onHide}
            size="xl"
            centered
            aria-labelledby="zoom-modal-title"
            contentClassName="bg-transparent border-0"
        >
            <Modal.Header closeButton closeVariant="white" className="border-0">
                <Modal.Title id="zoom-modal-title" className="visually-hidden">
                    {title} - Full View
                </Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center p-0">
                <Image
                    src={image}
                    alt={title}
                    fluid
                    style={{ maxHeight: '90vh', objectFit: 'contain' }}
                    className="rounded shadow-lg"
                />
            </Modal.Body>
        </Modal>
    );
}

export default ZoomModal;
