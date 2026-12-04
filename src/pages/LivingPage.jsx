import FooterLayout from "../components/layout/FooterLayout";
import HeaderLayout2 from "../components/layout/HeaderLayout2";
import ScheduleCard from "../components/cards/ScheduleCard";
import schedule from "../utils/schedule";
import { todo } from "../data/todo";
export default function LivingPage() {
  const weeks = schedule({ day: 15, month: 0, year: 2027 });
  const todoList = todo;
  return (
    <div className="bg-white flex flex-col min-h-dvh pb-40">
      <HeaderLayout2></HeaderLayout2>

      <div>
        {weeks.map((week) => {
          if (week === weeks[0]) {
            return (
              <ScheduleCard
                key={week.number}
                className="bg-[#0E7A4E] text-white"
                titleClassName="text-[11rem]"
                roomNumber={week.number}
                date={`${week.start}-${week.end}`}
                showLine={false}
              ></ScheduleCard>
            );
          } else {
            return (
              <ScheduleCard
                key={week.number}
                roomNumber={week.number}
                date={`${week.start}-${week.end}`}
              ></ScheduleCard>
            );
          }
        })}

        <div className="px-12  flex flex-col mt-5">
          <h2 className="font-Anton text-3xl">To do</h2>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            {todo.map((t) => {
              if (t === todo[0])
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
        </div>
      </div>

      <FooterLayout className="" backgroundColor="bg-[#211e1e]"></FooterLayout>
    </div>
  );
}
