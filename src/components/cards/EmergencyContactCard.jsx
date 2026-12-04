export default function Emergency({ Contact = "Emergency", Number }) {
  return (
    <div className="mt-4 flex justify-between px-5 py-1 bg-[#941010] font-Anton items-center text-white">
      <h2 className="text-[1.5rem]">{Contact}</h2>
      <h1 className="text-[3rem]">{Number}</h1>
    </div>
  );
}
