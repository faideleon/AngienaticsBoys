import FooterLayout from "../components/layout/FooterLayout";
import HeaderLayout from "../components/layout/HeaderLayout";
import schedule from "../utils/schedule";
import { garbageRooms, cr1, cr2 } from "../data/rooms";
export default function Home({ userRoom, setUserRoom }) {
  const weeks = schedule({ day: 10, month: 11, year: 2026 }, garbageRooms);

  const myWeek =
    weeks.find((week) => week.rooms.includes(userRoom)) ?? weeks[0];
  return (
    <div className="min-h-dvh bg-[#0E7A4E] flex flex-col">
      <HeaderLayout></HeaderLayout>
      <div className="p-2 pb-20 mb-10 text-[#FFFFFF] mt-auto flex flex-col items-start">
        <h4 className="ml-4 font-Archivo text-[1.5rem] tracking-[0.5px] font-bold ">
          Room {myWeek.number}
        </h4>
        <div className="flex items-center self-center">
          <h1 className=" font-Anton text-[clamp(4rem,28vw,8.5rem)] leading-none">
            GARBAGE
          </h1>
        </div>

        <h2 className="ml-3  -mt-2.5 font-Anton text-[clamp(1rem,10vw,5rem)] opacity-80">
          {Math.ceil((myWeek.startDate - Date.now()) / (24 * 60 * 60 * 1000))}{" "}
          days left
        </h2>
      </div>
      <FooterLayout className="bg-[#0E7A4E]"></FooterLayout>
    </div>
  );
}
