import PinIcon from "../icons/PinIcon";

export default function NewsCard({
  size = "text-[2rem]",
  date,
  headline,
  info,
  color,
  pin = false,
}) {
  return (
    <div className={`flex flex-col items-start ${color} p-8`}>
      <div className="flex">
        {pin && <PinIcon className="fill-white w-4  font-semibold"></PinIcon>}

        <h3 className="font-Archivo">{date}</h3>
      </div>
      <h2 className={`${size} font-Anton font-semibold`}>{headline}</h2>
      <h5 className="font-Archivo">{info}</h5>
    </div>
  );
}
