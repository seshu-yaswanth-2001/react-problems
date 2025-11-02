import { Link } from "react-router-dom";
import { componentConfig } from "./config/config";

const Home = () => {
  return (
    <div className="home">
      {componentConfig.map((item) => (
        <div className="componentsList" key={item.id}>
          <Link to={item.link}>{item.name}</Link>
        </div>
      ))}
    </div>
  );
};

export default Home;
