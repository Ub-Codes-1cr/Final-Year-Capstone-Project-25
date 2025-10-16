import toast from 'react-hot-toast';
import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRecoilValue } from "recoil";
import { userState } from "../../atoms";
import { axiosFetch } from '../../utils';
import { Loader } from '../../components';
import "./Message.scss";
import { getImageUrl } from "../../utils";

const Message = () => {
  const user = useRecoilValue(userState);
  const navigate = useNavigate();
  const { conversationID } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const { isLoading, error, data } = useQuery({
    queryKey: ['messages', conversationID],
    queryFn: () =>
      axiosFetch.get(`/messages/${conversationID}`)
        .then(({ data }) => {
          return data;
        })
        .catch((error) => {
          const message = error.response?.data?.message || 'Error loading messages';
          toast.error(message);
          throw error;
        }),
    enabled: !!user && !!conversationID,
    retry: false
  });
  
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (message) => 
      axiosFetch.post('/messages', message)
        .then(({ data }) => data)
        .catch((error) => {
          const message = error.response?.data?.message || 'Error sending message';
          toast.error(message);
          throw error;
        })
    ,
    onSuccess: () => {
      queryClient.invalidateQueries(['messages', conversationID]);
    }
  });

  const handleMessageSubmit = (event) => {
    event.preventDefault();
    const message = event.target[0].value.trim();
    
    if (!message) {
      toast.error('Please enter a message');
      return;
    }
    
    mutation.mutate({
      conversationID,
      description: message
    });

    event.target.reset();
  }

  if (!user) {
    return (
      <div className="message">
        <div className="container">
          <div className="error-message">Please log in to view messages</div>
        </div>
      </div>
    );
  }

  return (
    <div className="message">
      <div className="container">
        <span className="breadcrumbs">
          <Link to="/messages" className="link">Messages</Link>
        </span>
        {isLoading ? (
          <div className="loader"> <Loader /> </div>
        ) : error ? (
          <div className="error-message">
            {error.response?.data?.message || 'Something went wrong'}
          </div>
        ) : !data || !Array.isArray(data) ? (
          <div className="error-message">No messages found</div>
        ) : (
          <div className="messages">
            {data.map((message) => (
              <div 
                className={message.userID?._id === user?._id ? 'owner item' : 'item'} 
                key={message._id}
              >
                <img
                  src={message.userID?.image ? getImageUrl(message.userID.image) : '/media/noavatar.png'}
                  alt="user"
                />
                <p>{message.description}</p>
              </div>
            ))}
          </div>
        )}
        <hr />
        <form className="write" onSubmit={handleMessageSubmit}>
          <textarea 
            cols="30" 
            rows="10" 
            placeholder="Write a message"
            disabled={isLoading || error}
          ></textarea>
          <button 
            type='submit'
            disabled={isLoading || error || mutation.isLoading}
          >
            {mutation.isLoading ? 'Sending...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Message;