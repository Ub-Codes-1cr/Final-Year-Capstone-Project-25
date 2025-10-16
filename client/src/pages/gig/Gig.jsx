import toast from 'react-hot-toast';
import {useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { axiosFetch, getCountryFlag, getImageUrl } from '../../utils';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Loader, NextArrow, PrevArrow, Reviews } from '../../components';
import { useRecoilValue } from 'recoil';
import { userState } from '../../atoms';
import './Gig.scss';

import { CarouselProvider, Slider, Slide, ImageWithZoom, ButtonBack, ButtonNext, Image } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

const Gig = () => {
  const { _id } = useParams();
  const navigate = useNavigate();
  const user = useRecoilValue(userState);

  const { isLoading, error, data: gig } = useQuery({
    queryKey: ['gig', _id],
    queryFn: () =>
      axiosFetch.get(`/gigs/single/${_id}`)
        .then(({ data }) => {
          data.images = [data.cover, ...data.images];
          return data;
        })
        .catch(({ response }) => {
          toast.error(response.data.message);
        })
  });

  const { data: seller } = useQuery({
    queryKey: ['seller', gig?.userID?._id],
    queryFn: () => axiosFetch.get(`/users/${gig?.userID?._id}`).then(({ data }) => data),
    enabled: !!gig?.userID?._id,
    retry: 2
  });

  const hasSellerWallet = seller?.walletAddresses && seller.walletAddresses.length > 0;

  const handleCryptoPayment = () => {
    navigate(`/checkout/crypto/${_id}`);
  };

  const contactMutation = useMutation({
    mutationFn: async (sellerID) => {
      try {
        // First try to find existing conversation
        const response = await axiosFetch.get(`/conversations/single/${sellerID}/${user._id}`);
        return response.data;
      } catch (error) {
        if (error.response?.status === 404) {
          // This is expected when no conversation exists
          toast.loading('Creating new conversation...');
          const response = await axiosFetch.post('/conversations', {
            to: sellerID,
            from: user._id
          });
          toast.dismiss();
          return response.data;
        }
        // For other errors, rethrow
        throw error;
      }
    },
    onSuccess: (data) => {
      toast.success('Opening conversation...');
      navigate(`/message/${data.conversationID}`);
    },
    onError: (error) => {
      // Only show error toast for non-404 errors since 404 is handled in mutationFn
      if (error.response?.status !== 404) {
        const message = error.response?.data?.message || 'Error starting conversation';
        toast.error(message);
      }
    }
  });

  const handleContact = async () => {
    if (!user) {
      toast.error('Please login to contact the seller');
      navigate('/login');
      return;
    }

    if (user._id === gig?.userID?._id) {
      toast.error('You cannot message yourself');
      return;
    }

    try {
      await contactMutation.mutateAsync(gig?.userID?._id);
    } catch (error) {
      console.error('Error in handleContact:', error);
    }
  };

  const country = getCountryFlag(gig?.userID?.country);

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="gig">
      {isLoading ? (
        <div className="loading">
          <Loader />
        </div>
      ) : error ? (
        <div className="error">Something went wrong!</div>
      ) : (
        <div className="container">
          <div className="left">
            <span className="breadcrumbs">PUWork{">"}{gig?.category}</span>
            <h1>{gig?.title}</h1>
            <div className="user">
              <img
                className="pp"
                src={gig?.userID?.image ? getImageUrl(gig.userID.image) : '/media/noavatar.png'}
                alt={gig?.userID?.username}
              />
              <span>{gig?.userID?.username}</span>
              {!isNaN(gig?.totalStars / gig?.starNumber) && (
                <div className="stars">
                  {
                    Array(Math.round(gig?.totalStars / gig?.starNumber))
                      .fill()
                      .map((_, i) => (
                        <img src="/media/star.png" key={i} alt="rating star" />
                      ))}
                  <span>{(gig?.totalStars / gig?.starNumber).toFixed(1)}</span>
                </div>
              )}
            </div>
            
            <CarouselProvider
              naturalSlideHeight={100}
              naturalSlideWidth={125}
              totalSlides={gig?.images?.length || 0}
              infinite
              className='slider'
            >
              <Slider>
                {gig?.images?.map((img) => (
                  <Slide key={img}>
                    <Image src={getImageUrl(img)} alt={gig?.title} />
                  </Slide>
                ))}
              </Slider>

              <ButtonBack>
                <PrevArrow />
              </ButtonBack>

              <ButtonNext>
                <NextArrow />
              </ButtonNext>
            </CarouselProvider>

            <div className="right-mobile">
              <div className="price">
                <h3>{gig?.shortTitle}</h3>
                <h2>{gig?.price?.toLocaleString('en-IN', {
                  maximumFractionDigits: 0,
                  style: 'currency',
                  currency: 'INR',
                })}</h2>
              </div>
              <p>{gig?.shortDesc}</p>
              <div className="details">
                <div className="item">
                  <img src="/media/clock.png" alt="delivery time" />
                  <span>{gig?.deliveryTime} days Delivery</span>
                </div>
                <div className="item">
                  <img src="/media/recycle.png" alt="revisions" />
                  <span>{gig?.revisionNumber} Revisions</span>
                </div>
              </div>
              <div className="features">
                {gig?.features?.map((feature) => (
                  <div key={feature} className="item">
                    <img src="/media/greencheck.png" alt="feature check" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="payment-buttons">
                <button 
                  className="crypto-button" 
                  onClick={handleCryptoPayment}
                >
                  Pay with Crypto
                </button>
              </div>
            </div>
            <h2>About This Gig</h2>
            <p>{gig?.description}</p>
            <div className="seller">
              <h2>About The Seller</h2>
              <div className="user">
                <img
                  src={gig?.userID?.image ? getImageUrl(gig.userID.image) : '/media/noavatar.png'}
                  alt={gig?.userID?.username}
                />
                <div className="info">
                  <span>{gig?.userID?.username}</span>
                  <div className="stars">
                    {Array(5).fill().map((_, i) => (
                      <img src="/media/star.png" key={i} alt="rating star" />
                    ))}
                    <span>5</span>
                  </div>
                  <button 
                    onClick={handleContact}
                    disabled={contactMutation.isLoading}
                  >
                    {contactMutation.isLoading ? 'Starting chat...' : 'Contact Me'}
                  </button>
                </div>
              </div>
              <div className="box">
                <div className="items">
                  <div className="item">
                    <span className="title">From</span>
                    <span className="desc">{gig?.userID?.country}
                      <span className='flag'>
                        <img src={country?.normal} alt={gig?.userID?.country} />
                      </span>
                    </span>
                  </div>
                  <div className="item">
                    <span className="title">Member since</span>
                    <span className="desc">
                      {gig?.userID?.createdAt && 
                        `${MONTHS[new Date(gig.userID.createdAt).getMonth()]} ${new Date(gig.userID.createdAt).getFullYear()}`
                      }
                    </span>
                  </div>
                  <div className="item">
                    <span className="title">Avg. response time</span>
                    <span className="desc">4 hours</span>
                  </div>
                  <div className="item">
                    <span className="title">Last delivery</span>
                    <span className="desc">1 day</span>
                  </div>
                  <div className="item">
                    <span className="title">Languages</span>
                    <span className="desc">English</span>
                  </div>
                </div>
                <hr />
                <p>{gig?.userID?.description}</p>
              </div>
            </div>
            {_id && <Reviews gigId={_id} />}
          </div>
          <div className="right">
            <div className="price">
              <h3>{gig?.shortTitle}</h3>
              <h2>{gig?.price?.toLocaleString('en-IN', {
                maximumFractionDigits: 0,
                style: 'currency',
                currency: 'INR',
              })}</h2>
            </div>
            <p>{gig?.shortDesc}</p>
            <div className="details">
              <div className="item">
                <img src="/media/clock.png" alt="delivery time" />
                <span>{gig?.deliveryTime} days Delivery</span>
              </div>
              <div className="item">
                <img src="/media/recycle.png" alt="revisions" />
                <span>{gig?.revisionNumber} Revisions</span>
              </div>
            </div>
            <div className="features">
              {gig?.features?.map((feature) => (
                <div key={feature} className="item">
                  <img src="/media/greencheck.png" alt="feature check" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <div className="payment-buttons">
              <button 
                className="crypto-button" 
                onClick={handleCryptoPayment}
              >
                Pay with Crypto
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gig;