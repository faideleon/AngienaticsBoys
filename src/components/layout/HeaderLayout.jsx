import ChevronRight from "../icons/ChevronRight";
import PinIcon from "../icons/PinIcon";
import { Link } from "react-router";
import { news } from "../../data/news";
export default function () {
  return (
    <Link to="/news">
      <div className="px-3 py-4 flex text-white gap-5 bg-[#0a5537] font-semibold font-Archivo">
        <PinIcon className="fill-white"></PinIcon>
        <div className="flex gap-4">{news[0].headline}</div>
        <ChevronRight className="text-white ml-auto"></ChevronRight>
      </div>
    </Link>
  );
}
