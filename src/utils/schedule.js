

export default function schedule({ day, month, year }, rooms) {
  console.log("rooms", rooms);
  const startDate = new Date(year, month, day);
  return rooms.map((_, index) => {
    const start = new Date(startDate);
    start.setDate(startDate.getDate() + index * 7);
    const oneWeek = 7 * 24 * 60 * 60 * 1000;
    let weeksPassed = Math.floor((Date.now() - startDate) / oneWeek);
    if (weeksPassed < 0) weeksPassed = 0;
    const room = rooms[(weeksPassed + index) % rooms.length];
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    const newStart = start.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
    });

    const newEnd = end.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
    });
    
    return {
      ...room,
      start: newStart,
      startDate: start,
      end: newEnd,
      endDate: end,
    };
  });
}
