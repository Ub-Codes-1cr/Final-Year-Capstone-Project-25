import { useEffect } from 'react';
import { Link} from 'react-router-dom';
import { Featured, Slide } from '../../components';
import { CategoryCard, ProjectCard } from '../../components';
import { cards, projects } from '../../data';

import './Home.scss';

const Home = () => {

  useEffect(() => {
    window.scrollTo(0, 0)
  }, []);
  return (
    <div className='home'>
      <Featured /> 
      <div className="features" id = "features">
        <div className="container">
          <div className="item">
          <h1>Why PUWork ?</h1> <br></br>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h3>🚀 Earn While You Learn</h3>
            </div>
            <p>Work on flexible projects, from small tasks to long-term gigs.</p>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h3>🤝 Seamless Collaboration</h3>
            </div>
            <p>Connect with clients and fellow students in a secure environment.</p>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h3>🔒 Secure Payments </h3>
            </div>
            <p>Our escrow system ensures fair transactions and timely payouts.</p>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h3>24/7 support</h3>
            </div>
          </div>
        </div>
      </div>

      <br></br>
      <div className="explore" id = "explores">
        <div className="container">
        <br></br>
          <h1>Explore the marketplace</h1>
          <br></br>
          <br></br>
          <div className="items">
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/graphics-design.d32a2f8.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=design" className="link">
              Graphics & Design
                  </Link></span>
            </div>
            <div className="item">
            
              <img 
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/online-marketing.74e221b.svg"
                alt=""
              />
              <div className="line"></div>

              <span>
              <Link to="/gigs?category=social" className="link">
                  Digital Marketing
                  </Link>
              </span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/writing-translation.32ebe2e.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=writing&Translation" className="link">
              Writing & Translation
                  </Link>
              </span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/video-animation.f0d9d71.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=video" className="link">
              Video & Animation
                  </Link></span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/music-audio.320af20.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=voice" className="link">
              Music & Audio
                  </Link>
             </span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/programming.9362366.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=tech" className="link">
              Programming & Tech
                  </Link>
              </span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/business.bbdf319.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=seo" className="link">
              SEO
                  </Link>
                  </span>
            </div>
            <div className="item">
              <img
                src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/lifestyle.745b575.svg"
                alt=""
              />
              <div className="line"></div>
              <span>
              <Link to="/gigs?category=books" className="link">
              books
                  </Link>
                  </span>
            </div>
          </div>
        </div>
      </div>

      <br></br>
    
      <div id="allGigs">
        <Slide slidesToShow={5}>
        {
          cards.map((card) => (
            <CategoryCard key={card.id} data={card} />
          ))
        }
        </Slide>
      </div>
      <br></br>
      {/* PUWork community Component */}
      <div className="features dark" id = "puworkCommunity">
        <div className="container">
          <div className="item">
          <br></br>
            <h2>PUWork community</h2><br></br>
            <h1>Connect, Collaborate & Succeed</h1>
            <p>Join a professional network of skilled freelancers and clients, working together to achieve success</p>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h6>Connect to freelancers with shared passion and ignite innovation</h6>
            </div>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h6>Get matched with the perfect talent by a customer success manager</h6>
            </div>
            <div className="title">
              <img src="./media/check.png" alt="check" />
              <h6>Manage teamwork and boost productivity with one powerful workspace</h6>
            </div>
            <button>Explore PUWork Community</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home