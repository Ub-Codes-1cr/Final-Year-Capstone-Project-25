import { Link } from 'react-router-dom';
import { getImageUrl } from '../../utils';
import './GigCard.scss';

const GigCard = ({ data }) => {
  return (
    <Link to={`/gig/${data._id}`} className="link">
      <div className="gigCard">
        <img src={getImageUrl(data.cover)} alt={data.title} className="gig-cover" />
        <div className="info">
          <div className="user">
            <img src={data.userID.image ? getImageUrl(data.userID.image) : '/media/noavatar.png'} alt="" />
            <div className="user-info">
              <span className="username">{data.userID.username}</span>
              <span className="level">{data.userID.level || 'New Seller'}</span>
            </div>
          </div>
          <h3 className="title">{data.title}</h3>
          <p className="desc">{data.shortDesc || data.desc?.substring(0, 100)}...</p>
          <div className="star">
            <img src="/media/star.png" alt="" />
            <span>{!isNaN(data.totalStars / data.starNumber) && Math.round(data.totalStars / data.starNumber)}</span>
          </div>
        </div>
        <hr />
        <div className="detail">
          <img src="/media/heart.png" alt="" />
          <div className="price">
            <span>STARTING AT</span>
            <h2>$ {data.price}</h2>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default GigCard