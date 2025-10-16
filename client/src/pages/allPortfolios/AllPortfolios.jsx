import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { axiosFetch } from "../../utils";
import { PortfolioCard } from "../../components";
import "./AllPortfolios.scss";

function AllPortfolios() {
  const [sort, setSort] = useState("createdAt_desc");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sortOptions = [
    { value: "createdAt_desc", label: "Newest" },
    { value: "createdAt_asc", label: "Oldest" },
    { value: "rating", label: "Top Rated" },
    { value: "projects_desc", label: "Most Projects" },
    { value: "experience_desc", label: "Most Experienced" }
  ];

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["allPortfolios", sort],
    queryFn: () => {
      const queryParams = new URLSearchParams();
      queryParams.set('sort', sort);
      return axiosFetch
        .get(`/users/portfolios?${queryParams.toString()}`)
        .then((res) => res.data);
    }
  });

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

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
    <div className="allPortfolios">
      <div className="container">
        <div className="header">
          <h1>All Portfolios</h1>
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
              Loading portfolios...
            </div>
          ) : error ? (
            <div className="error">
              Oops! Something went wrong. Please try again later.
            </div>
          ) : data?.length === 0 ? (
            <div className="no-portfolios">
              No portfolios found yet.
            </div>
          ) : (
            data?.map((user) => (
              <PortfolioCard key={user._id} portfolio={user} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AllPortfolios; 