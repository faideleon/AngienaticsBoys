import { Link } from "react-router";

export default function HeaderLayout2() {
  return (
    <div className="bg-white py-7 px-4 flex font-Anton text-[1.6rem] justify-around text-[#1e1c1cd8]">
      <Link to="/schedule">Garbage</Link>
      <Link to="/cr1">CR 1</Link>
      <Link to="/cr2">CR 2</Link>
      <Link to="/living">Living</Link>
    </div>
  );
}
