import Header from "./Header";
import { Routes, Route } from "react-router-dom";
import Home from "./nav/Home";
import About from "./nav/About";
import Review from "./nav/Review";
import Contact from "./nav/Contact";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/review" element={<Review/>} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
