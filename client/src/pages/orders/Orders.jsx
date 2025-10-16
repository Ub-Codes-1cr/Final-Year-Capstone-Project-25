import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { axiosFetch } from "../../utils";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { userState } from "../../atoms";
import { Loader } from '../../components';
import "./Orders.scss";

const Orders = () => {
  const navigate = useNavigate();
  const user = useRecoilValue(userState);
  const setUser = useSetRecoilState(userState);
  const [authError, setAuthError] = useState(false);

  // Always run useEffect without early returns
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // If user is null, redirect to login
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // Define query parameters regardless of user state to avoid hook errors
  const queryEnabled = !!user;
  
  const { isLoading, error, data } = useQuery({
    queryKey: ["orders"],
    queryFn: () =>
      axiosFetch
        .get(`/orders`)
        .then(({ data }) => {
          setAuthError(false);
          return data;
        })
        .catch(({ response }) => {
          // Handle authentication errors
          if (response && (response.status === 401 || response.status === 403)) {
            // If server indicates auth is required, clear user state and redirect
            if (response.data && response.data.requiresAuth) {
              setAuthError(true);
              setUser(null);
              navigate("/login");
            }
          }
          console.log(response?.data || "Error fetching orders");
          throw new Error(response?.data?.message || "Error fetching orders");
        }),
    // Only run query if user exists
    enabled: queryEnabled,
    // Don't retry on auth errors
    retry: (failureCount, error) => {
      if (authError) return false;
      return failureCount < 3;
    }
  });

  const handleContact = async (order) => {
    if (!user) return;
    
    const sellerID = order.sellerID.hasOwnProperty("_id")
      ? order.sellerID._id
      : order.sellerID;
    const buyerID = order.buyerID.hasOwnProperty("_id")
      ? order.buyerID._id
      : order.buyerID;

    axiosFetch
      .get(`/conversations/single/${sellerID}/${buyerID}`)
      .then(({ data }) => {
        navigate(`/message/${data.conversationID}`);
      })
      .catch(async ({ response }) => {
        // Handle 401/403 errors
        if (response && (response.status === 401 || response.status === 403)) {
          if (response.data && response.data.requiresAuth) {
            setUser(null);
            navigate("/login");
            return;
          }
        }
        
        if (response && response.status === 404) {
          try {
            // Safety check to prevent null reference
            if (!user) return;
            
            // Create new conversation with current user as either buyer or seller
            const { data } = await axiosFetch.post("/conversations", {
              to: user.isSeller ? buyerID : sellerID,  // If user is seller, send to buyer, otherwise send to seller
              from: user.isSeller ? sellerID : buyerID  // If user is seller, send from seller, otherwise send from buyer
            });
            navigate(`/message/${data.conversationID}`);
          } catch (err) {
            // Handle authentication errors in conversation creation
            if (err.response && (err.response.status === 401 || err.response.status === 403)) {
              if (err.response.data && err.response.data.requiresAuth) {
                setUser(null);
                navigate("/login");
              }
            }
          }
        }
      });
  };

  // Render login prompt if user is null
  if (!user) {
    return (
      <div className="orders">
        <div className="error-message">
          Please log in to view your orders
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      {isLoading ? (
        <div className="loader"> <Loader /> </div>
      ) : error ? (
        <div className="error-message">
          {authError ? "Please log in to view your orders" : "Something went wrong!"}
        </div>
      ) : !data ? (
        "No data available"
      ) : (
        <div className="container">
          <div className="title">
            <h1>Orders</h1>
          </div>
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>{user.isSeller ? "Buyer" : "Seller"}</th>
                <th>Title</th>
                <th>Price</th>
                <th>Contact</th>
              </tr>
            </thead>
            <tbody>
              {data.map((order) => (
                <tr key={order._id}>
                  <td>
                    <img className="img" src={order.image} alt="" />
                  </td>
                  <td>
                    {user.isSeller
                      ? order.buyerID.username
                      : order.sellerID.username}
                  </td>
                  <td>{order.title.slice(0, 30)}...</td>
                  <td>
                    {order.price.toLocaleString("en-IN", {
                      maximumFractionDigits: 0,
                      style: "currency",
                      currency: "INR",
                    })}
                  </td>
                  <td>
                    <img
                      className="message"
                      src="./media/message.png"
                      alt="message"
                      onClick={() => handleContact(order)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
