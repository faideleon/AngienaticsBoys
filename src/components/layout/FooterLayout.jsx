import HomeIcon from "../icons/HomeIcon.jsx";
import Info from "../icons/Info.jsx";
import News from "../icons/News.jsx";
import Schedules from "../icons/Schedules.jsx";
import { Link } from "react-router";

export default function FooterLayout({
  className,
  color = "text-white",
  backgroundColor = "bg-[#0E7A4E]",
}) {
  return (
    <div
      className={` fixed bottom-0 inset-x-0 max-w-[480px] mx-auto ${backgroundColor}`}
    >
      <div
        className={`flex ${color} py-5 pb-0 px-3 justify-around mb-7 ${className} items-center`}
      >
        <Link to="/" aria-label="Home">
          <HomeIcon />
        </Link>
        <Link to="/schedule" aria-label="Schedule">
          <Schedules />
        </Link>
        <Link to="/news" aria-label="News">
          <News></News>
        </Link>
        <Link to="/info" aria-label="Info">
          <Info></Info>
        </Link>
      </div>
    </div>
  );
}
