import { Link, useLocation } from "react-router-dom";

const Back = () => {
  const location = useLocation();

  if (location.pathname !== "/") {
    return (
      <p
        style={{
          cursor: "pointer",
          textDecoration: "underline",
        }}
      >
        <Link to="/">Back</Link>
      </p>
    );
  }
};

export default Back;
