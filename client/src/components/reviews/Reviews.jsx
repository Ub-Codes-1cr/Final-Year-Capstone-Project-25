import React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Review, Loader } from '..';
import { axiosFetch } from '../../utils';
import toast from 'react-hot-toast';
import './Reviews.scss';

const Reviews = ({ gigId }) => {
    const navigation = useNavigate();
    const queryClient = useQueryClient();
    
    const { isLoading, error, data = [] } = useQuery({
        queryKey: ['reviews', gigId],
        queryFn: async () => {
            if (!gigId) {
                return [];
            }
            try {
                const response = await axiosFetch.get(`/reviews/gig/${gigId}`);
                return response.data.reviews || [];
            } catch (error) {
                console.error('Error fetching reviews:', error);
                toast.error('Failed to load reviews. Please try again later.');
                return [];
            }
        },
        enabled: !!gigId,
    });

    const mutation = useMutation({
        mutationFn: async (review) => {
            try {
                const response = await axiosFetch.post('/reviews', review);
                return response.data;
            } catch (error) {
                if (error.response?.data?.message === 'jwt expired') {
                    navigation('/login');
                }
                throw error;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['reviews', gigId]);
            toast.success('Review submitted successfully!');
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to submit review');
        }
    });

    const handleReviewSubmit = (event) => {
        event.preventDefault();

        const description = event.target[0].value;
        const star = event.target[1].value;
        
        if (star && description) {
            mutation.mutate({ gigID: gigId, description, star });
            event.target.reset();
        } else {
            toast.error('Please provide both a description and rating');
        }
    };

    if (!gigId) {
        return null;
    }

    return (
        <div className="reviews">
            <h2>Reviews</h2>
            {isLoading ? (
                <div className='loader'><Loader size={35} /></div>
            ) : error ? (
                <div className="error">Failed to load reviews. Please try again later.</div>
            ) : data.length === 0 ? (
                <div className="no-reviews">No reviews yet. Be the first to review!</div>
            ) : (
                data.map((review) => <Review key={review._id} review={review} />)
            )}
            <div className="add">
                <form className='addForm' onSubmit={handleReviewSubmit}>
                    <textarea 
                        cols="20" 
                        rows="10" 
                        placeholder='Write a review'
                        required
                    />
                    <select required>
                        <option value="">Select Rating</option>
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                    </select>
                    <button type="submit" disabled={mutation.isLoading}>
                        {mutation.isLoading ? 'Submitting...' : 'Submit Review'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Reviews;