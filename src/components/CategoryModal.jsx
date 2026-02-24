export default function CategoryModal({ title, options, onClose, onSelect }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
      <div className="bg-[#2a2a2a] p-6 rounded-xl w-full max-w-md shadow-2xl border border-red-500">

        <h2 className="text-3xl font-bold mb-4 text-red-500">{title}</h2>

        <div className="grid grid-cols-1 gap-4">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onSelect(opt)}
              className="bg-blue-600 hover:bg-blue-700 p-4 rounded-lg text-2xl font-bold shadow-lg"
            >
              {opt.name} — ${opt.price}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 bg-red-700 hover:bg-red-800 p-4 rounded-lg text-2xl font-bold w-full shadow-lg"
        >
          Cerrar
        </button>

      </div>
    </div>
  );
}
