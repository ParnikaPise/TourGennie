import { useState } from "react";

import "./App.css";

import Navbar from "./Components/navbar/navbar";
import Homepage from "./pages/homepage/homepage";
import Aboutus from "./pages/aboutuspage/aboutus";
import Contactus from "./pages/contactuspage/contactus";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Iternary from "./pages/iternarypage/iternary";

function App() {
  return (
    <div className="app">
      {/* <Homepage/> */}
      {/* <Aboutus/> */}
      {/* <Contactus/> */}
      <Router>
        <Routes>
          <Route path="/" Component={Homepage} />
          <Route path="/destinations" Component={Iternary} />
          <Route path="/shop" Component={Homepage} />
          <Route path="/aboutus" Component={Aboutus} />
          <Route path="/contactus" Component={Contactus} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
