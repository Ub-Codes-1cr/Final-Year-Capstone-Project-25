import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { axiosFetch, getImageUrl } from "../../utils";
import "./Profile.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faStar, 
  faBriefcase, 
  faGraduationCap,
  faEnvelope,
  faPhone,
  faUser,
  faCalendarAlt,
  faMoneyBill,
  faWallet,
  faUserTie,
  faLocationDot,
  faInfoCircle,
  faAddressCard,
  faChartLine
} from "@fortawesome/free-solid-svg-icons";
import { useRecoilValue } from "recoil";
import { userState } from "../../atoms";
import { Link } from "react-router-dom";

function Profile() {
  const { id } = useParams();
  const currentUser = useRecoilValue(userState);
  const isOwnProfile = currentUser && currentUser._id === id;

  const { isLoading, error, data: profile } = useQuery({
    queryKey: ["profile", id],
    queryFn: () =>
      axiosFetch.get(`/users/${id}`).then((res) => {
        return res.data;
      }),
  });

  const { data: userStats } = useQuery({
    queryKey: ["userStats", id],
    queryFn: () =>
      axiosFetch.get(`/users/${id}/stats`).then((res) => {
        return res.data;
      }),
  });

  if (isLoading) return <div className="loading">Loading profile...</div>;
  if (error) return <div className="error">Something went wrong!</div>;

  const defaultWallet = profile.walletAddresses?.find(w => w.isDefault);

  const walletSection = (
    <div className="info-section">
      <h2><FontAwesomeIcon icon={faWallet} /> Wallet</h2>
      <div className="wallet-container">
        <div className="wallet-title">Connected Accounts</div>
        <div className="wallet-display">
          {defaultWallet ? (
            <div className="wallet-item">
              <img src="https://cryptologos.cc/logos/ethereum-eth-logo.png" alt="ETH" />
              <span>{defaultWallet.address}</span>
            </div>
          ) : (
            <div className="wallet-info no-wallet">
              <span>No wallet connected</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="profile">
      <div className="container">
        <div className="profile-card">
          {/* Header Section */}
          <div className="header-section">
            <h1>{profile.username}</h1>
            <img
              src={profile.image ? getImageUrl(profile.image) : "/media/noavatar.png"}
              alt={profile.username}
              className="profile-image"
            />
            <div className="user-type">
              <FontAwesomeIcon icon={profile.isSeller ? faUserTie : faUser} />
              {profile.isSeller ? 'Seller' : 'Buyer'}
            </div>
          </div>

          {/* Stats Section */}
          <div className="info-section">
            <h2><FontAwesomeIcon icon={faChartLine} /> Profile Statistics</h2>
            <div className="contact-grid">
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faStar} /> Rating
                </label>
                <div className="value">{userStats?.avgRating?.toFixed(1) || "5.0"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faBriefcase} /> Projects
                </label>
                <div className="value">{userStats?.totalProjects || "3"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faGraduationCap} /> Experience
                </label>
                <div className="value">{profile.experience || "N/A"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faMoneyBill} /> Earnings
                </label>
                <div className="value">${userStats?.totalEarnings || "0"}</div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="info-section">
            <h2><FontAwesomeIcon icon={faAddressCard} /> Contact Information</h2>
            <div className="contact-grid">
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faEnvelope} /> Email
                </label>
                <div className="value">{profile.email || "Not provided"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faPhone} /> Phone
                </label>
                <div className="value">{profile.phone || "Not provided"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faCalendarAlt} /> Member Since
                </label>
                <div className="value">{new Date(profile.createdAt).toLocaleDateString()}</div>
              </div>
              {profile.country && (
                <div className="contact-item">
                  <label>
                    <FontAwesomeIcon icon={faLocationDot} /> Location
                  </label>
                  <div className="value">{profile.country}</div>
                </div>
              )}
            </div>
          </div>

          {/* About Me Section */}
          <div className="info-section">
            <h2><FontAwesomeIcon icon={faInfoCircle} /> About Me</h2>
            <div className="about-content">
              {profile.desc || "Hi, I am " + profile.username}
            </div>
          </div>

          {/* Payment Settings - Only for sellers */}
          {profile.isSeller && walletSection}

          {/* Performance Statistics */}
          <div className="info-section">
            <h2><FontAwesomeIcon icon={faChartLine} /> Performance Details</h2>
            <div className="contact-grid">
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faBriefcase} /> Projects Completed
                </label>
                <div className="value">{userStats?.totalProjects || "3"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faStar} /> Average Rating
                </label>
                <div className="value">{userStats?.avgRating?.toFixed(1) || "5.0"}</div>
              </div>
              <div className="contact-item">
                <label>
                  <FontAwesomeIcon icon={faUser} /> Total Reviews
                </label>
                <div className="value">{userStats?.totalReviews || "3"}</div>
              </div>
              {profile.isSeller && (
                <div className="contact-item">
                  <label>
                    <FontAwesomeIcon icon={faMoneyBill} /> Total Earnings
                  </label>
                  <div className="value">${userStats?.totalEarnings || "0"}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile; 