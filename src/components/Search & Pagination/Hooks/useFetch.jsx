import axios from "axios";
import { useState, useEffect, useRef } from "react";

const useFetch = (link) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    // Skip if link is null (for conditional fetching)
    if (!link) {
      return;
    }

    // Cancel previous request if it exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    let isMounted = true;

    async function getData() {
      try {
        setLoading(true);
        setError(null);
        const fetchAPI = await axios.get(link, {
          signal: controller.signal,
          timeout: 10000, // 10 second timeout
        });

        if (isMounted) {
          setData(fetchAPI.data);
        }
      } catch (err) {
        if (isMounted) {
          if (
            axios.isCancel(err) ||
            err.name === "CanceledError" ||
            err.code === "ERR_CANCELED"
          ) {
            // Request was cancelled, don't set error
            return;
          } else {
            setError(err);
            setData(null);
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    getData();

    return () => {
      isMounted = false;
      controller.abort();
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    };
  }, [link]);

  return { data, error, loading };
};

export default useFetch;
