import Home from "./component/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Page_1 from "./component/Page_1";
import Nav from "./component/Nav";

/**
 * Main App Component
 * Netflix-style application with routing
 * Routes: Home landing page, Video watch page
 */
const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-black min-h-screen">
        {/* Navigation Bar */}
        <Nav />

        {/* Routes */}
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />

          {/* Video Watch Page */}
          <Route path="/watch/:movieId" element={<Page_1 />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;

