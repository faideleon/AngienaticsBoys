export default function Penalty({ className }) {
  return (
    <div className={`${className} flex flex-col`}>
      <h1 className="text-3xl font-Anton font-normal text-red-900 text-start">
        Penalty for avoiding task:
      </h1>
      <h5 className="text-xl text-start">NO VISITORS FOR A MONTH</h5>
    </div>
  );
}
