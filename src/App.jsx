import NestedApp from "./components/File Explorer/NestedApp";
import Home from "./Home";
import { Routes, Route } from "react-router-dom";

import "./main.css";
import Back from "./components/Back";
import SearchApp from "./components/Search & Pagination/SearchApp";

const App = () => {
  return (
    <div className="app">
      <Back />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fileExplorer" element={<NestedApp />} />
        <Route path="/SearchPagination" element={<SearchApp />} />
      </Routes>
    </div>
  );
};

export default App;
