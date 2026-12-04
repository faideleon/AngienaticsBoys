export default function ScheduleCard({
  className = "bg-white text-[#322f2f]",
  date,
  roomNumber,
  titleClassName,
  showLine = true,
}) {
  return (
    <div className={`mb-5 px-12 py-2 ${className}`}>
      <div className="flex flex-col min-[350px]:flex-row min-[350px]:justify-between min-[350px]:gap-4 ">
        <h1 className={`text-[3rem] font-Anton leading-none ${titleClassName}`}>
          {roomNumber}
        </h1>
        <div className="self-end mb-2 flex flex-col items-end font-Archivo font-semibold gap-2">
          <h4>{date}</h4>
        </div>
      </div>
      {showLine && <hr className="border-[#1c1a1a64] mt-4" />}
    </div>
  );
}
