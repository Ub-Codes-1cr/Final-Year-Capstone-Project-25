import { useState, useRef, useEffect } from 'react';
import { GigCard, Loader } from '../../components';
import { useQuery } from "@tanstack/react-query";
import { useLocation } from 'react-router-dom';
import { axiosFetch } from '../../utils';
import './Gigs.scss';

const Gigs = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [sortBy, setSortBy] = useState('sales');
  const [category, setCategory] = useState('');
  const minRef = useRef();
  const maxRef = useRef();
  const { search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const constructQueryUrl = () => {
    const params = new URLSearchParams(search);
    const min = minRef.current?.value || '';
    const max = maxRef.current?.value || '';

    if (min) params.set('min', min);
    if (max) params.set('max', max);
    if (sortBy) params.set('sort', sortBy);

    return `/gigs?${params.toString()}`;
  };

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ['gigs', search, sortBy],
    queryFn: async () => {
      try {
        const { data } = await axiosFetch.get(constructQueryUrl());
        if (data && data.length > 0) {
          setCategory(data[0].category || '');
        }
        return data || [];
      } catch (error) {
        console.error("Error fetching gigs:", error);
        return [];
      }
    }
  });
  
  useEffect(() => {
    refetch();
  }, [sortBy, search]);

  const handleSortBy = (type) => {
    setSortBy(type);
    setOpenMenu(false);
  };

  const handlePriceFilter = () => {
    refetch();
  };

  const displayCategory = category ? category[0]?.toUpperCase() + category.slice(1) : 'All Categories';

  return (
    <div className='gigs'>
      <div className="container">
        <span className="breadcrumbs">
          PUWork {category && `> ${displayCategory}`}
        </span>
        <h1>{displayCategory}</h1>
        <p>Explore the boundaries of art and technology with PUWork {category} artists</p>
        <div className="menu">
          <div className="left">
            <span>Budget</span>
            <input ref={minRef} type="number" placeholder='min' defaultValue="" />
            <input ref={maxRef} type="number" placeholder='max' defaultValue="" />
            <button onClick={handlePriceFilter}>Apply</button>
          </div>
          <div className="right">
            <span className='sortBy'>Sort By</span>
            <span className='sortType'>{sortBy === 'sales' ? 'Best Selling' : 'Newest'}</span>
            <img src="/media/down.png" alt="" onClick={() => setOpenMenu(!openMenu)} />
            {openMenu && (
              <div className="rightMenu">
                {sortBy === 'sales' 
                  ? <span onClick={() => handleSortBy('createdAt')}>Newest</span>
                  : <span onClick={() => handleSortBy('sales')}>Best Selling</span>
                }
              </div>
            )}
          </div>
        </div>
        <div className="cards">
          {isLoading ? (
            <div className='loader'> 
              <Loader size={45} /> 
            </div>
          ) : error ? (
            'Something went wrong!'
          ) : data && data.length > 0 ? (
            data.map((gig) => <GigCard key={gig._id} data={gig} />)
          ) : (
            <div className="no-gigs">No gigs found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gigs;