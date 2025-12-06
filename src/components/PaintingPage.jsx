import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Image, Button, Form, ListGroup, Badge, Breadcrumb } from 'react-bootstrap';
import { museums } from '../data/paintings';

function PaintingPage() {
    const { id } = useParams();
    console.log("Painting ID from URL:", id);

    // Flatten paintings to find the one we need
    const allPaintings = museums.flatMap(m => m.paintings.map(p => ({ ...p, museumId: m.id, museumName: m.name })));
    console.log("All available painting IDs:", allPaintings.map(p => p.id));

    const painting = allPaintings.find(p => p.id === id);
    console.log("Found painting:", painting);

    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState('');
    const [isBookmarked, setIsBookmarked] = useState(false);

    useEffect(() => {
        if (painting) {
            try {
                // Load comments
                const storedComments = JSON.parse(localStorage.getItem(`comments-${id}`)) || [];
                setComments(storedComments);

                // Check bookmark status
                const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
                setIsBookmarked(bookmarks.some(b => b.id === id));
            } catch (error) {
                console.error("Error parsing localStorage:", error);
                // Fallback to empty state if parsing fails
                setComments([]);
                setIsBookmarked(false);
            }
        }
    }, [id, painting]);

    if (!painting) {
        return (
            <>
                <Container className="py-5 text-center">
                    <h2>Painting not found</h2>
                    <p className="text-muted">The painting "{id}" could not be found.</p>
                    <Link to="/" className="btn btn-primary">Return Home</Link>
                </Container>
            </>
        );
    }

    const handleAddComment = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const comment = {
            id: Date.now(),
            text: newComment,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            reactions: { heart: 0, thumbsUp: 0 },
            replies: []
        };

        const updatedComments = [...comments, comment];
        setComments(updatedComments);
        localStorage.setItem(`comments-${id}`, JSON.stringify(updatedComments));
        setNewComment('');
    };

    const handleAddReply = (commentId) => {
        if (!replyText.trim()) return;

        const reply = {
            id: Date.now(),
            text: replyText,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            reactions: { heart: 0, thumbsUp: 0 }
        };

        const updatedComments = comments.map(comment => {
            if (comment.id === commentId) {
                return {
                    ...comment,
                    replies: [...(comment.replies || []), reply]
                };
            }
            return comment;
        });

        setComments(updatedComments);
        localStorage.setItem(`comments-${id}`, JSON.stringify(updatedComments));
        setReplyText('');
        setReplyingTo(null);
    };

    const handleReaction = (commentId, reactionType, isReply = false, parentCommentId = null) => {
        const updatedComments = comments.map(comment => {
            if (isReply && comment.id === parentCommentId) {
                // Update reaction on a reply
                return {
                    ...comment,
                    replies: comment.replies.map(reply => {
                        if (reply.id === commentId) {
                            return {
                                ...reply,
                                reactions: {
                                    ...(reply.reactions || { heart: 0, thumbsUp: 0 }),
                                    [reactionType]: ((reply.reactions && reply.reactions[reactionType]) || 0) + 1
                                }
                            };
                        }
                        return reply;
                    })
                };
            } else if (!isReply && comment.id === commentId) {
                // Update reaction on main comment
                return {
                    ...comment,
                    reactions: {
                        ...(comment.reactions || { heart: 0, thumbsUp: 0 }),
                        [reactionType]: ((comment.reactions && comment.reactions[reactionType]) || 0) + 1
                    }
                };
            }
            return comment;
        });

        setComments(updatedComments);
        localStorage.setItem(`comments-${id}`, JSON.stringify(updatedComments));
    };

    const toggleBookmark = () => {
        const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
        let updatedBookmarks;

        if (isBookmarked) {
            updatedBookmarks = bookmarks.filter(b => b.id !== id);
        } else {
            updatedBookmarks = [...bookmarks, painting];
        }

        localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
        setIsBookmarked(!isBookmarked);
    };

    if (!painting) {
        return <Container className="py-5 text-center"><h2>Painting not found</h2><Link to="/">Go Home</Link></Container>;
    }

    return (
        <Container className="py-5">
            {painting.museumId && painting.museumName ? (
                <Breadcrumb className="mb-4">
                    <Breadcrumb.Item href="#/">Home</Breadcrumb.Item>
                    <Breadcrumb.Item href={`#/museum/${painting.museumId}`}>{painting.museumName}</Breadcrumb.Item>
                    <Breadcrumb.Item active>{painting.title}</Breadcrumb.Item>
                </Breadcrumb>
            ) : (
                <Breadcrumb className="mb-4">
                    <Breadcrumb.Item href="#/">Home</Breadcrumb.Item>
                    <Breadcrumb.Item active>{painting.title}</Breadcrumb.Item>
                </Breadcrumb>
            )}

            <Row className="mb-5">
                <Col md={6} className="mb-4 mb-md-0">
                    <div className="shadow-lg rounded overflow-hidden">
                        <Image src={painting.image} alt={painting.title} fluid className="w-100" />
                    </div>
                </Col>
                <Col md={6}>
                    <h1 className="display-5 fw-bold mb-2">{painting.title}</h1>
                    <h2 className="h4 text-muted mb-3">{painting.artist}, {painting.year}</h2>

                    <Button
                        variant={isBookmarked ? "warning" : "outline-dark"}
                        onClick={toggleBookmark}
                        className="mb-4"
                        aria-pressed={isBookmarked}
                        aria-label={isBookmarked ? `Remove ${painting.title} from bookmarks` : `Add ${painting.title} to bookmarks`}
                    >
                        <i className={`bi ${isBookmarked ? 'bi-star-fill' : 'bi-star'} me-2`} aria-hidden="true"></i>
                        {isBookmarked ? 'Bookmarked' : 'Add to Bookmarks'}
                    </Button>

                    <div className="p-4 bg-light rounded-3">
                        <h3 className="h5 fw-bold">About the Work</h3>
                        <p className="lead fs-6">{painting.description}</p>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col md={10} className="mx-auto">
                    <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
                        <h2 className="h3">Visitor Discussion</h2>
                        <Badge bg="secondary">{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</Badge>
                    </div>

                    <Form onSubmit={handleAddComment} className="mb-5" aria-label="Add a comment">
                        <Form.Group className="mb-3" controlId="commentInput">
                            <Form.Label className="fw-semibold">Share your thoughts</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="What details do you notice? What is your interpretation?"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                aria-describedby="commentHelp"
                            />
                            <Form.Text id="commentHelp" className="text-muted">Share your interpretation or observations about this artwork.</Form.Text>
                        </Form.Group>
                        <Button variant="dark" type="submit">Post Comment</Button>
                    </Form>

                    <ListGroup variant="flush">
                        {comments.length > 0 ? (
                            comments.map(comment => (
                                <ListGroup.Item key={comment.id} className="bg-transparent border-bottom py-4 comment-item">
                                    <div className="d-flex justify-content-between mb-2">
                                        <strong className="text-primary">Art Enthusiast</strong>
                                        <small className="text-muted">{comment.date} at {comment.time}</small>
                                    </div>
                                    <p className="mb-3">{comment.text}</p>

                                    {/* Reactions */}
                                    <div className="d-flex gap-3 align-items-center mb-2">
                                        <button
                                            className="btn btn-sm btn-outline-secondary reaction-btn"
                                            onClick={() => handleReaction(comment.id, 'heart')}
                                            aria-label={`Like this comment, ${(comment.reactions && comment.reactions.heart) || 0} likes`}
                                        >
                                            <i className="bi bi-heart-fill text-danger" aria-hidden="true"></i> {(comment.reactions && comment.reactions.heart) || 0}
                                        </button>
                                        <button
                                            className="btn btn-sm btn-outline-secondary reaction-btn"
                                            onClick={() => handleReaction(comment.id, 'thumbsUp')}
                                            aria-label={`Thumbs up this comment, ${(comment.reactions && comment.reactions.thumbsUp) || 0} thumbs up`}
                                        >
                                            <i className="bi bi-hand-thumbs-up-fill text-primary" aria-hidden="true"></i> {(comment.reactions && comment.reactions.thumbsUp) || 0}
                                        </button>
                                        <button
                                            className="btn btn-sm btn-link text-decoration-none"
                                            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                            aria-expanded={replyingTo === comment.id}
                                            aria-label="Reply to this comment"
                                        >
                                            <i className="bi bi-reply-fill" aria-hidden="true"></i> Reply
                                        </button>
                                    </div>

                                    {/* Reply Form */}
                                    {replyingTo === comment.id && (
                                        <div className="mt-3 ms-4 p-3 bg-light rounded">
                                            <Form onSubmit={(e) => { e.preventDefault(); handleAddReply(comment.id); }} aria-label="Reply to comment">
                                                <Form.Group className="mb-2" controlId={`replyInput-${comment.id}`}>
                                                    <Form.Label className="visually-hidden">Write a reply</Form.Label>
                                                    <Form.Control
                                                        as="textarea"
                                                        rows={2}
                                                        placeholder="Write a reply..."
                                                        value={replyText}
                                                        onChange={(e) => setReplyText(e.target.value)}
                                                        autoFocus
                                                        aria-label="Write a reply"
                                                    />
                                                </Form.Group>
                                                <div className="d-flex gap-2">
                                                    <Button variant="dark" size="sm" type="submit">Reply</Button>
                                                    <Button variant="outline-secondary" size="sm" onClick={() => setReplyingTo(null)}>Cancel</Button>
                                                </div>
                                            </Form>
                                        </div>
                                    )}

                                    {/* Replies */}
                                    {comment.replies && comment.replies.length > 0 && (
                                        <div className="ms-4 mt-3 border-start border-2 ps-3">
                                            {comment.replies.map(reply => (
                                                <div key={reply.id} className="mb-3 reply-item">
                                                    <div className="d-flex justify-content-between mb-1">
                                                        <strong className="text-info">Visitor</strong>
                                                        <small className="text-muted">{reply.date} at {reply.time}</small>
                                                    </div>
                                                    <p className="mb-2">{reply.text}</p>
                                                    <div className="d-flex gap-3">
                                                        <button
                                                            className="btn btn-sm btn-outline-secondary reaction-btn"
                                                            onClick={() => handleReaction(reply.id, 'heart', true, comment.id)}
                                                            aria-label={`Like this reply, ${(reply.reactions && reply.reactions.heart) || 0} likes`}
                                                        >
                                                            <i className="bi bi-heart-fill text-danger" aria-hidden="true"></i> {(reply.reactions && reply.reactions.heart) || 0}
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-secondary reaction-btn"
                                                            onClick={() => handleReaction(reply.id, 'thumbsUp', true, comment.id)}
                                                            aria-label={`Thumbs up this reply, ${(reply.reactions && reply.reactions.thumbsUp) || 0} thumbs up`}
                                                        >
                                                            <i className="bi bi-hand-thumbs-up-fill text-primary" aria-hidden="true"></i> {(reply.reactions && reply.reactions.thumbsUp) || 0}
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </ListGroup.Item>
                            ))
                        ) : (
                            <p className="text-muted text-center py-5">
                                <i className="bi bi-chat-left-text fs-1 d-block mb-3"></i>
                                No comments yet. Be the first to share your thoughts!
                            </p>
                        )}
                    </ListGroup>
                </Col>
            </Row>
        </Container>
    );
}

export default PaintingPage;
