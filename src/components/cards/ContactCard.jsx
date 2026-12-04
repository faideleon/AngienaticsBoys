import PhoneIcon from "../icons/Phone";
export default function ContactCard({
  ContactPerson,
  Name,
  Number,
  className,
}) {
  return (
    <div className="mt-4">
      <div className={`${className} flex justify-between items-center`}>
        <div className="flex flex-col">
          <h4 className="text-2xl font-Archivo font-bold">{ContactPerson}</h4>
          <h3 className="font-Archivo font-semibold">
            {Name} - {Number}
          </h3>
        </div>
        <PhoneIcon></PhoneIcon>
      </div>
      <hr className="border-b border-[#0b0a0a19] mt-1" />
    </div>
  );
}
