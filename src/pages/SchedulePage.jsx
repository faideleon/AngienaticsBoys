import FooterLayout from "../components/layout/FooterLayout";
import HeaderLayout2 from "../components/layout/HeaderLayout2";
import ScheduleCard from "../components/cards/ScheduleCard";
import schedule from "../utils/schedule";
import { todo } from "../data/todo";
import { garbageRooms, cr1, cr2 } from "../data/rooms";
import Penalty from "../components/layout/Penalty";

export default function SchedulePage({ area }) {
  let rooms;
  switch (area.name) {
    case "Garbage":
      rooms = garbageRooms;
      break;
    case "CR 1":
      rooms = cr1;
      break;
    case "CR 2":
      rooms = cr2;
      break;
    case "LivingRoom":
      rooms = garbageRooms;
      break;
  }

  console.log("areas", area);
  const weeks = schedule(
    { day: area.day, month: area.month, year: area.year },
    rooms,
  );
  console.log("weeks", weeks);
  const todoList = todo;
  return (
    <div className="bg-white flex flex-col min-h-dvh pb-40">
      <HeaderLayout2></HeaderLayout2>

      <div>
        {weeks.map((week) => {
          if (week === weeks[0]) {
            return (
              <ScheduleCard
                key={week.number || week.name}
                className={
                  area.name === "Garbage" || area.name === "LivingRoom"
                    ? "bg-[#0E7A4E] text-white"
                    : "bg-[#8a1212] text-white"
                }
                titleClassName={`${area.name === "Garbage" || area.name === "LivingRoom" ? "min-[400px]:text-[8rem] text-[6rem]" : "min-[410px]:text-[5rem] text-[4rem]"}`}
                roomNumber={week.number || week.name}
                date={`${week.start}-${week.end}`}
                showLine={false}
              ></ScheduleCard>
            );
          } else {
            return (
              <ScheduleCard
                key={week.number || week.name}
                roomNumber={week.number || week.name}
                date={`${week.start}-${week.end}`}
              ></ScheduleCard>
            );
          }
        })}

        <div className="px-12  flex flex-col mt-5">
          <h2 className="font-Anton text-3xl">To do</h2>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            {area.todo.map((t, index) => {
              if (t === area.todo[0])
                return (
                  <li key={t} className="mt-2">
                    {t}
                  </li>
                );
              else {
                return <li key={t}>{t}</li>;
              }
            })}
          </ul>
          <hr className=" border-[#24202078] mt-8" />
          <Penalty className="mt-4"></Penalty>
        </div>
      </div>

      <FooterLayout className="" backgroundColor="bg-[#211e1e]"></FooterLayout>
    </div>
  );
}
