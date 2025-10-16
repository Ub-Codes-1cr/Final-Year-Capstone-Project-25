import toast from 'react-hot-toast';
import { useEffect, useReducer, useState } from 'react';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { gigReducer, initialState } from '../../reducers/gigReducer';
import { cards } from '../../data';
import { axiosFetch, generateImageURL } from '../../utils';
import { useRecoilValue } from 'recoil';
import { userState } from '../../atoms';
import { useWallet } from '@solana/wallet-adapter-react';
import './Add.scss';

const Add = () => {
  const user = useRecoilValue(userState);
  const { connected, publicKey } = useWallet();
  const [state, dispatch] = useReducer(gigReducer, initialState);
  const [coverImage, setCoverImage] = useState(null);
  const [gigImages, setGigImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Set wallet address when connected
  useEffect(() => {
    if (connected && publicKey) {
      dispatch({
        type: 'CHANGE_INPUT',
        payload: { 
          name: 'walletAddress', 
          value: publicKey.toString() 
        }
      });
      dispatch({
        type: 'CHANGE_INPUT',
        payload: { 
          name: 'walletNetwork', 
          value: 'Solana' 
        }
      });
    }
  }, [connected, publicKey]);

  const mutation = useMutation({
    mutationFn: (gig) =>
      axiosFetch.post('/gigs', gig)
        .then(({data}) => {
          return data;
        })
        .catch(({response}) => {
          toast.error(response.data.message);
        }),
    onSuccess: () => {
      queryClient.invalidateQueries(['my-gigs']);
      toast.success("Congratulations! You're on the market!");
      setTimeout(() => {
        navigate('/my-gigs');
      }, 2000);
    }
  });

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    dispatch({
      type: 'CHANGE_INPUT',
      payload: { name, value }
    });
  };

  const handleFormFeature = (event) => {
    event.preventDefault();
    const feature = event.target[0].value.trim();
    if (feature) {
      dispatch({
        type: 'ADD_FEATURE',
        payload: feature
      });
      event.target.reset();
    }
  };

  const handleImageUploads = async () => {
    if (!coverImage) {
      toast.error('Please select a cover image');
      return;
    }

    try {
      setUploading(true);
      setDisabled(false);
      
      // Log the file being uploaded for debugging
      console.log('Uploading cover image:', {
        name: coverImage.name,
        type: coverImage.type,
        size: coverImage.size
      });

      // Upload cover image
      const coverResult = await generateImageURL(coverImage);
      console.log('Cover upload result:', coverResult);

      // Upload additional images if any
      let imageUrls = [];
      if (gigImages.length > 0) {
        console.log(`Uploading ${gigImages.length} additional images`);
        const uploadPromises = [...gigImages].map(async (img) => {
          try {
            const result = await generateImageURL(img);
            return result.url;
          } catch (err) {
            console.error(`Failed to upload image ${img.name}:`, err);
            return null;
          }
        });

        imageUrls = (await Promise.all(uploadPromises)).filter(Boolean);
      }

      if (!coverResult.url) {
        throw new Error('Cover image upload failed - no URL returned');
      }

      dispatch({
        type: 'ADD_IMAGES',
        payload: { 
          cover: coverResult.url, 
          images: imageUrls 
        }
      });

      setUploading(false);
      setDisabled(true);
      toast.success('Images uploaded successfully!');
    } catch (error) {
      console.error('Image upload error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      
      setUploading(false);
      setDisabled(false);
      
      // More specific error messages
      if (error.response?.status === 404) {
        toast.error('Upload service not available. Please try again later.');
      } else if (error.response?.status === 413) {
        toast.error('Image file is too large. Please use a smaller image.');
      } else if (error.response?.status === 415) {
        toast.error('Invalid image format. Please use JPG, PNG, or GIF.');
      } else {
        toast.error(error.response?.data?.message || 'Failed to upload images. Please try again.');
      }
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const form = {...state, userID: user._id};
    
    // Validate all required fields
    for(let key in form) {
      if(form[key] === '' || form[key].length === 0) {
        toast.error('Please fill input field: ' + key);
        return;
      }
    }

    if (!form.cover) {
      toast.error('Please upload a cover image');
      return;
    }

    // Validate wallet connection
    if (!connected || !publicKey) {
      toast.error('Please connect your wallet before creating a gig');
      return;
    }

    // Ensure wallet address is set
    if (!form.walletAddress) {
      toast.error('Wallet address is required');
      return;
    }

    mutation.mutate(form);
  };

  return (
    <div className='add'>
      <div className="container">
        <h1>Add New Gig</h1>
        <div className="sections">
          <div className="left">
            <label>Title</label>
            <input 
              name='title' 
              type="text" 
              placeholder="e.g. I will do something I'm really good at" 
              onChange={handleFormChange} 
            />

            <label>Category</label>
            <select name="category" onChange={handleFormChange}>
              <option value=''>Category</option>
              {cards && cards.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.slug[0].toUpperCase() + item.slug.slice(1)}
                </option>
              ))}
            </select>

            <div className="images">
              <div className="imagesInputs">
                <label>Cover Image</label>
                <input 
                  type="file" 
                  accept='image/*' 
                  onChange={(event) => setCoverImage(event.target.files[0])} 
                />
                <br />
                <label>Upload Images</label>
                <input 
                  type="file" 
                  accept='image/*' 
                  multiple 
                  onChange={(event) => setGigImages(event.target.files)} 
                />
              </div>
              <button onClick={handleImageUploads} disabled={uploading || disabled}>
                {uploading ? 'Uploading...' : disabled ? 'Uploaded!' : 'Upload'}
              </button>
            </div>

            <label>Description</label>
            <textarea 
              name="description" 
              id="" 
              rows={10} 
              placeholder="Brief descriptions to introduce your service to customers" 
              onChange={handleFormChange}
            ></textarea>

            <label>Short Title</label>
            <input 
              name='shortTitle' 
              type="text" 
              placeholder="e.g. One-page web design" 
              onChange={handleFormChange} 
            />

            <label>Short Description</label>
            <textarea 
              name="shortDesc" 
              id="" 
              rows={10} 
              placeholder="Short description of your service" 
              onChange={handleFormChange}
            ></textarea>

            <label>Delivery Time (in days)</label>
            <input 
              name='deliveryTime' 
              type="number" 
              min="1" 
              placeholder="e.g. 3" 
              onChange={handleFormChange} 
            />

            <label>Revision Number</label>
            <input 
              name='revisionNumber' 
              type="number" 
              min="1" 
              placeholder="e.g. 2" 
              onChange={handleFormChange} 
            />

            <label>Add Features</label>
            <form onSubmit={handleFormFeature} className="addFeature">
              <input type="text" placeholder="e.g. page design" />
              <button type="submit">Add</button>
            </form>
            <div className="addedFeatures">
              {state.features.map((feature) => (
                <div className="item" key={feature}>
                  <button onClick={() => dispatch({ type: 'REMOVE_FEATURE', payload: feature })}>
                    {feature} <span>X</span>
                  </button>
                </div>
              ))}
            </div>

            <label>Price</label>
            <input 
              name='price' 
              type="number" 
              min="1" 
              placeholder="e.g. 59" 
              onChange={handleFormChange} 
            />
          </div>
          <div className="right">
            <h2>Wallet Information</h2>
            <div className="wallet-section">
              {connected && publicKey ? (
                <div className="wallet-info">
                  <p>Your wallet is connected:</p>
                  <p className="address">{publicKey.toString()}</p>
                  <p className="network">Solana</p>
                </div>
              ) : (
                <div className="wallet-warning">
                  <p>Please connect your wallet to create a gig</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <button onClick={handleFormSubmit} disabled={!connected || !publicKey}>
          Create Gig
        </button>
      </div>
    </div>
  );
};

export default Add;