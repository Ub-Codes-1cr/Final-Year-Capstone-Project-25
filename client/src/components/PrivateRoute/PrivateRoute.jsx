import { Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { axiosFetch } from '../../utils';
import { Loader } from '..';

// Wrap the component logic to prevent hooks being conditionally rendered
const PrivateRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        setIsLoading(true);
        const response = await axiosFetch.get('/auth/status');
        if (response.data && response.data.user) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Instead of conditional rendering based on auth state,
  // use a loading state pattern which is safer for hooks
  if (isLoading) {
    return (
      <div className="loading-container">
        <Loader />
      </div>
    );
  }

  // Only redirect after loading is complete
  if (!isAuthenticated) {
    return <Navigate to='/login' state={{ from: pathname }} replace />;
  }

  // Render children only when authenticated and not loading
  return children;
};

export default PrivateRoute;