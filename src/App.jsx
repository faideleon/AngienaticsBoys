import Home from "./pages/Home.jsx";
import { Routes, Route } from "react-router";
import SchedulePage from "./pages/SchedulePage.jsx";
import CR1Page from "./pages/CR1Page.jsx";
import CR2Page from "./pages/CR2Page.jsx";
import LivingPage from "./pages/LivingPage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import InfoPages from "./pages/InfoPages.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import React, { useState } from "react";
import { areas } from "./data/category.js";
export default function App() {
  const [userRoom, setUserRoom] = useState(
    localStorage.getItem("userRoom") ?? "01",
  );
  return (
    <div className="max-w-[480px] mx-auto">
      <Routes>
        <Route
          path="/"
          element={<Home userRoom={userRoom} setUserRoom={setUserRoom} />}
        ></Route>
        {areas.map((area) => {
          return (
            <Route
              key={area.path}
              path={area.path}
              element={<SchedulePage area={area}></SchedulePage>}
            ></Route>
          );
        })}
        <Route path="/news" element={<NewsPage />}></Route>
        <Route
          path="/info"
          element={<InfoPages userRoom={userRoom} setUserRoom={setUserRoom} />}
        ></Route>
      </Routes>
    </div>
  );
}
