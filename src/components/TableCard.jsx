export default function TableCard({ number, status, user, abrirMesa }) {
  const colors = {
    libre: "bg-green-500",
    ocupado: "bg-red-500",
    reservado: "bg-yellow-400",
  };

  return (
    <div
      onClick={() => abrirMesa(number)}
      className={`rounded-xl shadow-lg p-6 text-white font-bold text-xl flex flex-col items-center justify-center transition transform hover:scale-105 cursor-pointer ${colors[status]}`}
    >
      <span className="text-4xl">{number}</span>
      {user && <span className="text-sm mt-2 opacity-90">{user}</span>}
    </div>
  );
}
