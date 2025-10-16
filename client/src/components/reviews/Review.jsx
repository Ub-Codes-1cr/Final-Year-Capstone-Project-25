import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from "../../utils";
import { toast } from 'react-hot-toast';
import { axiosFetch } from '../../utils';
import './Review.scss';

const Review = ({ review }) => {
    const [helpful, setHelpful] = useState({
        likes: review.helpful?.likes || 0,
        dislikes: review.helpful?.dislikes || 0,
        userVote: review.helpful?.userVote || null
    });

    const handleHelpful = async (isHelpful) => {
        try {
            if (helpful.userVote === isHelpful) {
                toast.error('You have already voted this way');
                return;
            }

            const response = await axiosFetch.post(`/reviews/${review._id}/helpful`, {
                isHelpful
            });

            if (response.data.success || response.data.error === false) {
                setHelpful({
                    likes: response.data.helpful?.likes || helpful.likes,
                    dislikes: response.data.helpful?.dislikes || helpful.dislikes,
                    userVote: isHelpful
                });
                toast.success('Thank you for your feedback!');
            } else {
                toast.error('Failed to update vote. Please try again.');
            }
        } catch (error) {
            console.error('Error updating helpful vote:', error);
            if (error.response?.data?.message === 'jwt expired') {
                toast.error('Your session has expired. Please log in again.');
            } else {
                toast.error(error.response?.data?.message || 'Something went wrong!');
            }
        }
    };

    return (
        <div className="review">
            <div className="user">
                <img 
                    className="pp" 
                    src={review.userID.image ? getImageUrl(review.userID.image) : "/media/noavatar.png"} 
                    alt={review.userID.username} 
                />
                <div className="info">
                    <span>{review.userID.username}</span>
                    <div className="country">
                        <span>{review.userID.country}</span>
                    </div>
                </div>
            </div>
            <div className="stars">
                {Array(5).fill().map((_, i) => (
                    <img 
                        key={i} 
                        src="/media/star.png" 
                        alt={`${i + 1} star`} 
                        className={i < review.star ? "active" : ""} 
                    />
                ))}
                <span>{review.star}</span>
            </div>
            <p>{review.description}</p>
            <div className="helpful">
                <span>Helpful?</span>
                <button 
                    className={`helpful-btn ${helpful.userVote === true ? 'active' : ''}`}
                    onClick={() => handleHelpful(true)}
                >
                    <img src="/media/like.png" alt="thumbs up" />
                    <span>Yes ({helpful.likes})</span>
                </button>
                <button 
                    className={`helpful-btn ${helpful.userVote === false ? 'active' : ''}`}
                    onClick={() => handleHelpful(false)}
                >
                    <img src="/media/dislike.png" alt="thumbs down" />
                    <span>No ({helpful.dislikes})</span>
                </button>
            </div>
        </div>
    );
};

export default Review; 