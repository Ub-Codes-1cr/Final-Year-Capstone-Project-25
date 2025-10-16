import Slider from "react-slick";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import NextArrow from "../Arrows/NextArrow";
import PrevArrow from "../Arrows/PrevArrow";
import { axiosFetch, getImageUrl } from "../../utils";
import { useRecoilState } from "recoil";
import { userState } from "../../atoms";
import { Loader } from "..";
import "./Navbar.scss";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useRecoilState(userState);
  const [isLoading, setIsLoading] = useState(false);
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        setIsLoading(true);
        const response = await axiosFetch.get('/auth/status');
        if (response.data && response.data.user) {
          setUser(response.data.user);
          // Update localStorage to match the server state
          localStorage.setItem('user', JSON.stringify(response.data.user));
        }
      } catch (error) {
        // Clear both user state and localStorage on auth failure
        setUser(null);
        localStorage.removeItem('user');
        console.log('Auth check failed:', error.response?.data?.message || 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    // Check auth status on component mount
    checkAuthStatus();
  }, [setUser]);

  useEffect(() => {
    const isActive = () => {
      window.scrollY > 0 ? setShowMenu(true) : setShowMenu(false);
    };

    window.addEventListener("scroll", isActive);
    return () => {
      window.removeEventListener("scroll", isActive);
    };
  }, []);

  const menuLinks = [
    { path: "/gigs?category=design", name: "Graphics & Design" },
    { path: "/gigs?category=video", name: "Video & Animation" },
    { path: "/gigs?category=writing&Translation", name: "Writing & Translation" },
    { path: "/gigs?category=ai", name: "AI Services" },
    { path: "/gigs?category=social", name: "Digital Marketing" },
    { path: "/gigs?category=voice", name: "Music & Audio" },
    { path: "/gigs?category=tech", name: "Programming & Tech" },
    {path: "/gigs?category=illustration", name: "Illustration" },
    {path: "/gigs?category=seo", name: "SEO"},
    {path: "/gigs?category=books", name: "Books"},
    {path: "/gigs?category=dataentry", name: "Data Entry"}
  ];

  const settings = {
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 2,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  const handleLogout = async () => {
    try {
      await axiosFetch.post("/auth/logout");
      setUser(null);
      localStorage.removeItem('user');
      navigate("/");
    } catch (error) {
      console.log(error.response?.data?.message || 'Failed to logout');
    }
  };

  const handleWalletConnect = () => {
    setIsWalletConnected(true);
    console.log('Wallet connected');
  };

  const handleWalletDisconnect = () => {
    setIsWalletConnected(false);
    console.log('Wallet disconnected');
  };

  return (
    <nav className={showMenu || pathname !== "/" ? "navbar active" : "navbar"}>
      <div className="container">
        <div className="logo">
          <Link to="/" className="link" onClick={scrollToTop}>
            <img src="/media/logo2.jpeg" alt="PUWork Logo" className="logo-image" />
            <span className="text">  PUWork</span>
          </Link>
        </div>

        <div className="links">
          <div className="menu-links">
            <Link to="/" className="link" onClick={scrollToTop}>
              Home 
            </Link>
            <Link to="/#features" className="link" onClick={() => handleScrollTo("features")}>
              Features
            </Link>
            <span>
              <Link to="/#explores" className="link" onClick={() => handleScrollTo("explores")}>
                Explore
              </Link>
            </span>
            <span>
              <Link to="/#puworkCommunity" className="link" onClick={() => handleScrollTo("puworkCommunity")}>
                Community
              </Link>
            </span>
            <span>
              <Link to="/all-gigs" className="link">
                All Gigs
              </Link>
            </span>
            <span>
              <Link to="/all-portfolios" className="link">
                All Portfolios
              </Link>
            </span>
          </div>
          {isLoading ? (
            <Loader size={35} />
          ) : (
            <>
              {!user && (
                <span>
                  <Link to="/login" className="link">
                  <button>
                      Sign in 
                    </button>
                  </Link>
                </span>
              )}
              {!user && (
                <Link to="/register" className={`link ${showMenu || pathname !== "/" ? "join-active" : ""}`}>
                    <button>
                      Register
                    </button>
                </Link>
              )}
              {user && (
                <div className="user" onClick={() => setShowPanel(!showPanel)}>
                  <img 
                    src={user?.image ? getImageUrl(user.image) : "/media/noavatar.png"} 
                    alt={user?.username} 
                  />
                  <span>{user?.username}</span>
                  {showPanel && (
                    <div className="options">
                      <Link className="link" to={`/profile/${user._id}`}>
                        Profile
                      </Link>
                      <Link className="link" to="/edit-profile">
                        Edit Profile
                      </Link>
                      {user?.isSeller && (
                        <>
                          <Link className="link" to="/my-gigs">
                            My Gigs
                          </Link>
                          <Link className="link" to="/organize">
                            Add New Gig
                          </Link>
                        </>
                      )}
                      <Link className="link" to="/orders">
                        Orders
                      </Link>
                      <Link className="link" to="/messages">
                        Messages
                      </Link>
                      <div className="wallet-section">
                        {isWalletConnected ? (
                          <button className="connected" onClick={handleWalletDisconnect}>
                            <i className="fas fa-wallet"></i> Disconnect Wallet
                          </button>
                        ) : (
                          <button onClick={handleWalletConnect}>
                            <i className="fas fa-wallet"></i> Connect Wallet
                          </button>
                        )}
                        <button onClick={() => console.log('Copy address clicked')}>
                          <i className="fas fa-copy"></i> Copy Address
                        </button>
                      </div>
                      <Link className="link" to="/" onClick={handleLogout}>
                        Logout
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {pathname !== "/" && (
        <>
          <hr />
          <Slider className="menu" {...settings}>
            {menuLinks.map(({ path, name }) => (
              <div key={name} className="menu-item">
                <Link className="link" to={path}>
                  {name}
                </Link>
              </div>
            ))}
          </Slider>
        </>
      )}
    </nav>
  );
};

export default Navbar;

