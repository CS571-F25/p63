import React, { useState } from 'react';
import { Button, Tooltip, OverlayTrigger } from 'react-bootstrap';

function ShareButton({ title, text }) {
    const [showTooltip, setShowTooltip] = useState(false);

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setShowTooltip(true);
            setTimeout(() => setShowTooltip(false), 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    };

    const renderTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
            Link Copied!
        </Tooltip>
    );

    return (
        <OverlayTrigger
            placement="top"
            delay={{ show: 250, hide: 400 }}
            overlay={renderTooltip}
            show={showTooltip}
        >
            <Button
                variant="outline-primary"
                size="sm"
                onClick={handleShare}
                className="d-flex align-items-center gap-2"
                aria-label="Share this page"
            >
                <i className="bi bi-share-fill" aria-hidden="true"></i>
                {text || "Share"}
            </Button>
        </OverlayTrigger>
    );
}

export default ShareButton;
