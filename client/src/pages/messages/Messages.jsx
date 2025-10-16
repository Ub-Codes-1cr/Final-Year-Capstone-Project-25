import moment from 'moment';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient, useMutation, useQuery } from '@tanstack/react-query';
import { axiosFetch } from '../../utils';
import { useRecoilValue } from 'recoil';
import { userState } from '../../atoms';
import { Loader } from '../../components';
import toast from 'react-hot-toast';
import './Messages.scss';

const Messages = () => {
  const user = useRecoilValue(userState);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const { isLoading, error, data } = useQuery({
    queryKey: ['conversations'],
    queryFn: () =>
      axiosFetch.get('/conversations')
        .then(({ data }) => {
          return data;
        })
        .catch((error) => {
          const message = error.response?.data?.message || 'Error loading conversations';
          toast.error(message);
          throw error;
        }),
    enabled: !!user,
    retry: false
  });

  const mutation = useMutation({
    mutationFn: async (id) => {
      try {
        const { data } = await axiosFetch.patch(`/conversations/${id}`);
        return data;
      } catch (error) {
        const message = error.response?.data?.message || 'Error updating conversation';
        toast.error(message);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['conversations']);
      toast.success('Conversation marked as read');
    },
    onError: (error) => {
      console.error('Mutation error:', error);
      toast.error('Failed to mark conversation as read');
    }
  });

  const handleMessageRead = async (id) => {
    if (!id) {
      toast.error('Invalid conversation ID');
      return;
    }

    try {
      await mutation.mutateAsync(id);
    } catch (error) {
      // Error is handled in mutation callbacks
      console.error('Error in handleMessageRead:', error);
    }
  };

  if (!user) {
    return (
      <div className="messages">
        <div className="container">
          <div className="error-message">Please log in to view messages</div>
        </div>
      </div>
    );
  }

  return (
    <div className='messages'>
      <div className="container">
        <div className="title">
          <h1>Messages</h1>
        </div>
        {isLoading ? (
          <div className='loader'> <Loader /> </div>
        ) : error ? (
          <div className="error-message">
            {error.response?.data?.message || 'Something went wrong!'}
          </div>
        ) : !data || !Array.isArray(data) ? (
          <div className="no-messages">No messages found</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>{user.isSeller ? 'Buyer' : 'Seller'}</th>
                <th>Last Message</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((conv) => (
                <tr 
                  key={conv._id} 
                  className={
                    ((user.isSeller && !conv.readBySeller) || 
                    (!user.isSeller && !conv.readByBuyer)) ? "active" : ''
                  }
                >
                  <td>{user.isSeller ? conv.buyerID?.username : conv.sellerID?.username}</td>
                  <td>
                    <Link className='link' to={`/message/${conv.conversationID}`}>
                      {conv?.lastMessage ? `${conv.lastMessage.slice(0, 100)}...` : 'No messages yet'}
                    </Link>
                  </td>
                  <td>{moment(conv.updatedAt).fromNow()}</td>
                  <td>
                    {((user.isSeller && !conv.readBySeller) || 
                      (!user.isSeller && !conv.readByBuyer)) && (
                      <button 
                        onClick={() => handleMessageRead(conv.conversationID)}
                        disabled={mutation.isLoading}
                      >
                        {mutation.isLoading ? 'Updating...' : 'Mark as read'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Messages;