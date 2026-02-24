import React from "react";

const Sidebar: React.FC = () => {
  return (
    <aside className="w-40 bg-slate-950 border-r border-slate-800 p-2 flex flex-col gap-2 text-xs">
      <button className="px-3 py-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-left">
        Mesas
      </button>

      <button className="px-3 py-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-left">
        Categorías
      </button>

      <button className="px-3 py-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-left">
        Ajustes
      </button>
    </aside>
  );
};

export default Sidebar;
