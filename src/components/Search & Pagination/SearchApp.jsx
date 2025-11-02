import useFetch from "./Hooks/useFetch";
import useDebounce from "./Hooks/useDebounce";

import Pagination from "./Pagination";
import Search from "./Search";

import { useRef, useState, useEffect, useMemo, useCallback, memo } from "react";

const ShowData = memo((props) => {
  const { data, error, loading } = props;

  if (loading) {
    return (
      <div className="data-container">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="data-container">
        <p>Error: {error.message}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="data-container">
        <p>No Items Available</p>
      </div>
    );
  }

  return (
    <div className="data-container">
      {data.map((item) => (
        <div className="card" key={item.id}>
          <img
            className="image"
            src={item.image}
            alt={item.name}
            loading="lazy"
          />
          <div className="card-body">
            <p className="card-title">{item.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
});

ShowData.displayName = "ShowData";

const SearchApp = () => {
  const [input, setInput] = useState("");
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedInput = useDebounce(input, 500);

  const cache = useRef(new Map());
  const prevDebouncedInput = useRef(debouncedInput);

  // Reset to page 1 when search query changes
  useEffect(() => {
    if (prevDebouncedInput.current !== debouncedInput && currentPage !== 1) {
      setCurrentPage(1);
    }
    prevDebouncedInput.current = debouncedInput;
  }, [debouncedInput, currentPage]);

  const LINK = useMemo(() => {
    return `https://dummyjson.com/recipes/search?limit=${itemsPerPage}&skip=${
      (currentPage - 1) * itemsPerPage
    }&q=${debouncedInput}`;
  }, [debouncedInput, currentPage, itemsPerPage]);

  const cachedData = cache.current.get(LINK);
  const shouldFetch = !cachedData;

  const {
    data: fetchedData,
    error,
    loading,
  } = useFetch(shouldFetch ? LINK : null);

  useEffect(() => {
    if (fetchedData && !cache.current.has(LINK)) {
      cache.current.set(LINK, fetchedData);
      // Limit cache size to prevent memory issues
      if (cache.current.size > 50) {
        const firstKey = cache.current.keys().next().value;
        cache.current.delete(firstKey);
      }
    }
  }, [fetchedData, LINK]);

  const data = cachedData || fetchedData || {};

  const totalItems = useMemo(() => data.total || 0, [data.total]);
  const totalPages = useMemo(
    () => Math.ceil(totalItems / itemsPerPage),
    [totalItems, itemsPerPage]
  );

  const currentItems = useMemo(() => data.recipes || [], [data.recipes]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleInputChange = useCallback((value) => {
    setInput(value);
  }, []);

  return (
    <div className="search-container">
      <Search input={input} setInput={handleInputChange} />
      <ShowData data={currentItems} error={error} loading={loading} />
      {totalItems > 0 && (
        <Pagination
          currentPage={currentPage}
          setCurrentPage={handlePageChange}
          totalPages={totalPages}
        />
      )}
    </div>
  );
};

export default SearchApp;
