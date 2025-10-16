import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { axiosFetch } from "../../utils";
import { GigCard } from "../../components";
import "./AllGigs.scss";

function AllGigs() {
  const [sort, setSort] = useState("createdAt");
  const [open, setOpen] = useState(false);

  // Add useEffect to scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sortOptions = [
    { value: "createdAt", label: "Newest" },
    { value: "sales", label: "Best Selling" },
    { value: "price_asc", label: "Price (Low to High)" },
    { value: "price_desc", label: "Price (High to Low)" }
  ];

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["allGigs", sort],
    queryFn: () => {
      const queryParams = new URLSearchParams();
      queryParams.set('sort', sort);
      return axiosFetch
        .get(`/gigs?${queryParams.toString()}`)
        .then((res) => res.data);
    }
  });

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (open && !event.target.closest('.right')) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div className="allGigs">
      <div className="container">
        <div className="header">
          <h1>All Gigs</h1>
          <div className="menu">
            <div className="right">
              <span className="sortBy">Sort by:</span>
              <span className="sortType">
                {sortOptions.find(option => option.value === sort)?.label}
                <img 
                  src="/img/down.png" 
                  alt="" 
                  className={open ? 'rotate' : ''} 
                  onClick={() => setOpen(!open)} 
                />
              </span>
              {open && (
                <div className="rightMenu">
                  {sortOptions.map((option) => (
                    <span
                      key={option.value}
                      className={sort === option.value ? 'active' : ''}
                      onClick={() => reSort(option.value)}
                    >
                      {option.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="cards">
          {isLoading ? (
            <div className="loading">
              Loading amazing gigs for you...
            </div>
          ) : error ? (
            <div className="error">
              Oops! Something went wrong. Please try again later.
            </div>
          ) : data?.length === 0 ? (
            <div className="no-gigs">
              No gigs found. Be the first to create one!
            </div>
          ) : (
            data?.map((gig) => <GigCard key={gig._id} data={gig} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default AllGigs; 