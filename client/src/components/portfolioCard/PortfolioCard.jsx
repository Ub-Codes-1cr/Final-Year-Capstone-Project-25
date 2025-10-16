import { Link } from "react-router-dom";
import "./PortfolioCard.scss";
import { useQuery } from "@tanstack/react-query";
import { axiosFetch, getImageUrl } from "../../utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faLocationDot, 
  faStar, 
  faBriefcase, 
  faGraduationCap 
} from "@fortawesome/free-solid-svg-icons";

const PortfolioCard = ({ portfolio }) => {
  const { isLoading, error, data: userStats } = useQuery({
    queryKey: ["userStats", portfolio._id],
    queryFn: () =>
      axiosFetch.get(`/users/${portfolio._id}/stats`).then((res) => res.data),
  });

  return (
    <Link to={`/profile/${portfolio._id}`} className="portfolioCard">
      <div className="portfolioTop">
        <img 
          src={portfolio.image ? getImageUrl(portfolio.image) : "/media/noavatar.png"} 
          alt={portfolio.username} 
        />
        <div className="info">
          <div className="user">
            <h2>{portfolio.username}</h2>
            {portfolio.country && (
              <span className="location">
                <FontAwesomeIcon icon={faLocationDot} />
                {portfolio.country}
              </span>
            )}
          </div>
          <div className="stats">
            {!isLoading && !error && (
              <>
                <span className="rating">
                  <FontAwesomeIcon icon={faStar} className="star-icon" />
                  {userStats.avgRating?.toFixed(1) || "New"}
                </span>
                <span className="projects">
                  <FontAwesomeIcon icon={faBriefcase} />
                  {userStats.totalProjects} Projects
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="portfolioBottom">
        <div className="skills">
          {portfolio.skills?.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill">
              {skill}
            </span>
          ))}
          {portfolio.skills?.length > 3 && (
            <span className="more">+{portfolio.skills.length - 3}</span>
          )}
        </div>
        <p className="desc">{portfolio.description?.substring(0, 100)}...</p>
        <div className="experience">
          <FontAwesomeIcon icon={faGraduationCap} />
          <span>{portfolio.experience || "Not specified"}</span>
        </div>
      </div>
    </Link>
  );
};

export default PortfolioCard; 