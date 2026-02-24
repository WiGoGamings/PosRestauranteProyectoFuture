import { useState, useCallback } from "react";

export default function Mesas() {
    // -----------------------------
    // ESTADOS PRINCIPALES
    // -----------------------------
    const [items, setItems] = useState([]);

    // Cliente actual
    const [customerName, setCustomerName] = useState("");
    const [customerAddress, setCustomerAddress] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");

    // Base de datos local de clientes
    const [customerDB, setCustomerDB] = useState([]);
    const [customerSearch, setCustomerSearch] = useState("");

    // Órdenes guardadas
    const [orders, setOrders] = useState([]);

    // Paneles
    const [activeCategory, setActiveCategory] = useState(null);
    const [showClientPanel, setShowClientPanel] = useState(false);
    const [showCustomerDB, setShowCustomerDB] = useState(false);
    const [showOrders, setShowOrders] = useState(false);

    // Panel de modificadores
    const [modifierPanel, setModifierPanel] = useState({
        open: false,
        index: null,
    });
    // Para productos con mitades (ej. pizza)
    const [selectedHalf, setSelectedHalf] = useState(null);

    // Panel de ajustes

    const [showSettingsScreen, setShowSettingsScreen] = useState(false);
    const [theme, setTheme] = useState("dark"); // oscuro por defecto

    // Privacidad

    const goToPrivacyPage = () => { window.location.href = "/privacidad"; };
    const [showPrivacyScreen, setShowPrivacyScreen] = useState(false);

    // admin
    const [showAdmin, setShowAdmin] = useState(false);


    









    // -----------------------------
    // CATEGORÍAS Y PRODUCTOS
    // -----------------------------
    const categories = {
        Pizza: [
            { name: "Large Pizza", price: 12.99 },
            { name: "Medium Pizza", price: 10.99 },
            { name: "Sicilian", price: 15.95 },
            { name: "Extra Cheese", price: 2.0 },
            { name: "Pepperoni", price: 1.5 },
            { name: "Veggie", price: 1.5 },
            { name: "Chicken Pizza", price: 13.99 },
            { name: "White Pizza", price: 14.99 },
        ],
        Specials: [
            { name: "Lunch Combo", price: 9.99 },
            { name: "Family Deal", price: 19.99 },
            { name: "2x1 Pizza", price: 22.99 },
        ],
        Appetizers: [
            { name: "Garlic Knots", price: 4.99 },
            { name: "Mozzarella Sticks", price: 6.99 },
            { name: "Chicken Wings", price: 9.99 },
        ],
        Salads: [
            { name: "Caesar Salad", price: 7.95 },
            { name: "Garden Salad", price: 5.95 },
            { name: "Greek Salad", price: 8.95 },
        ],
        Pasta: [
            { name: "Spaghetti", price: 10.99 },
            { name: "Baked Ziti", price: 11.99 },
            { name: "Lasagna", price: 12.99 },
        ],
        Fish: [
            { name: "Salmon", price: 16.99 },
            { name: "Tilapia", price: 14.99 },
        ],
        Entrees: [
            { name: "Chicken Parm", price: 15.99 },
            { name: "Eggplant Parm", price: 14.99 },
            { name: "Chicken Francese", price: 16.95 },
        ],
        Sides: [
            { name: "Rice", price: 3.0 },
            { name: "Fries", price: 3.5 },
            { name: "Veggies", price: 4.0 },
        ],
        Dessert: [
            { name: "Cheesecake", price: 5.99 },
            { name: "Tiramisu", price: 6.99 },
        ],
        Drinks: [
            { name: "Coca-Cola", price: 2.5 },
            { name: "Sprite", price: 2.5 },
            { name: "Water", price: 1.5 },
        ],
    };

    // Colores por categoría (gamer oscuro)
    const categoryColors = {
        Pizza: "from-[#7b2ff7] to-[#b266ff]",
        Specials: "from-[#1f6feb] to-[#4ea1ff]",
        Appetizers: "from-[#00d4ff] to-[#4ff3ff]",
        Salads: "from-[#ff2e88] to-[#ff6fb0]",
        Pasta: "from-[#f5d300] to-[#ffe666]",
        Fish: "from-[#00ff88] to-[#66ffbf]",
        Entrees: "from-[#ff3b3b] to-[#ff7b7b]",
        Sides: "from-[#00e0c6] to-[#66f5e3]",
        Dessert: "from-[#ff66cc] to-[#ff99dd]",
        Drinks: "from-[#009dff] to-[#4fc3ff]",
    };

    // -----------------------------
    // MODIFICADORES
    // -----------------------------
    const fixedModifiers = [
        { name: "No Onion", price: 0 },
        { name: "Extra Cheese", price: 2 },
        { name: "Extra Sauce", price: 1 },
        { name: "Well Done", price: 0 },
        { name: "Add Bacon", price: 3 },
    ];

    const categoryModifiers = {
        Pizza: [
            { name: "Pepperoni", price: 1.5 },
            { name: "Mushrooms", price: 1 },
            { name: "Sausage", price: 1.5 },
            { name: "Anchovies", price: 2 },
        ],
        Salads: [
            { name: "Ranch", price: 0 },
            { name: "Caesar", price: 0 },
            { name: "Italian", price: 0 },
            { name: "Balsamic", price: 0 },
        ],
        Pasta: [
            { name: "Alfredo", price: 2 },
            { name: "Marinara", price: 0 },
            { name: "Vodka Sauce", price: 2 },
        ],
    };

    // -----------------------------
    // FUNCIONES PRINCIPALES
    // -----------------------------
    const addItem = useCallback((item) => {
        setItems((prev) => {
            const existingIndex = prev.findIndex((p) => p.name === item.name);
            if (existingIndex !== -1) {
                const updated = [...prev];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: (updated[existingIndex].quantity || 1) + 1,
                };
                return updated;
            }
            return [...prev, { ...item, quantity: 1, modifiers: [] }];
        });
    }, []);

    const clearOrder = () => setItems([]);

    const total = items.reduce(
        (acc, item) =>
            acc +
            item.price * (item.quantity || 1) +
            (item.modifiers || []).reduce(
                (mAcc, m) => mAcc + (m.price || 0),
                0
            ),
        0
    );

    const sendOrder = () => {
        const orderData = {
            cliente: customerName,
            direccion: customerAddress,
            telefono: customerPhone,
            items,
            total,
            fecha: new Date().toLocaleString(),
        };

        // Guardar la orden
        setOrders((prev) => [...prev, orderData]);

        // Limpiar productos
        clearOrder();

        // Limpiar datos del cliente
        setCustomerName("");
        setCustomerAddress("");
        setCustomerPhone("");

        // Cerrar paneles si están abiertos
        setShowClientPanel(false);
        setShowOrders(false);
    };

    const editOrder = (index) => {
        const order = orders[index];

        setCustomerName(order.cliente);
        setCustomerAddress(order.direccion);
        setCustomerPhone(order.telefono);
        setItems(order.items);

        const updated = [...orders];
        updated.splice(index, 1);
        setOrders(updated);

        setShowOrders(false);
    };

    const saveClient = () => {
        const clientData = {
            nombre: customerName,
            direccion: customerAddress,
            telefono: customerPhone,
            fecha: new Date().toLocaleString(),
        };

        setCustomerDB((prev) => [...prev, clientData]);
        setShowClientPanel(false);
    };

    const filteredCustomers = customerDB.filter((client) =>
        client.nombre.toLowerCase().includes(customerSearch.toLowerCase())
    );

    const addModifier = (modifier) => {
        setItems((prev) => {
            const updated = [...prev];
            const item = updated[modifierPanel.index];
            if (!item.modifiers) item.modifiers = [];
            item.modifiers.push(modifier);
            return updated;
        });
    };

    // -----------------------------
    // UI PRINCIPAL
    // -----------------------------
    return (
        <div
            className={`min-h-screen p-4 flex gap-4 font-[Inter] overflow-hidden
    ${theme === "dark"
                    ? "bg-gradient-to-br from-[#050814] via-[#060b1b] to-[#0a1224] text-white"
                    : "bg-white text-black"
                }
  `}
        >

            {/* COLUMNA IZQUIERDA — CATEGORÍAS */}
            <div className="w-[22%] bg-[#0b1220]/80 backdrop-blur-md p-3 rounded-3xl grid grid-cols-2 gap-3 overflow-y-auto shadow-[0_0_25px_rgba(0,0,0,0.6)]">
                {Object.keys(categories).map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`
              relative overflow-hidden
              bg-gradient-to-br ${categoryColors[cat] || "from-[#1f2937] to-[#111827]"}
              text-white rounded-2xl px-3 py-3 text-xs font-bold text-center
              shadow-[0_0_12px_rgba(0,0,0,0.6)]
              hover:shadow-[0_0_18px_rgba(0,255,255,0.5)]
              hover:scale-[1.05] active:scale-[0.98]
              transition-all duration-200 ease-out
            `}
                    >
                        <span className="drop-shadow-[0_0_4px_rgba(0,0,0,0.8)]">
                            {cat}
                        </span>
                    </button>
                ))}

                <button
                    onClick={() => setShowClientPanel(true)}
                    className="
            bg-gradient-to-br from-[#f97316] to-[#fb923c]
            text-white rounded-2xl px-3 py-3 text-xs font-bold
            shadow-[0_0_12px_rgba(0,0,0,0.6)]
            hover:shadow-[0_0_18px_rgba(255,148,94,0.7)]
            hover:scale-[1.05] active:scale-[0.98]
            transition-all duration-200 ease-out
          "
                >
                    Cliente
                </button>

                <button
                    onClick={() => setShowCustomerDB(true)}
                    className="
            bg-gradient-to-br from-[#14b8a6] to-[#2dd4bf]
            text-white rounded-2xl px-3 py-3 text-xs font-bold
            shadow-[0_0_12px_rgba(0,0,0,0.6)]
            hover:shadow-[0_0_18px_rgba(45,212,191,0.7)]
            hover:scale-[1.05] active:scale-[0.98]
            transition-all duration-200 ease-out
          "
                >
                    Clientes
                </button>

                <button
                    onClick={() => setShowOrders(true)}
                    className="
            bg-gradient-to-br from-[#8b5cf6] to-[#a855f7]
            text-white rounded-2xl px-3 py-3 text-xs font-bold
            shadow-[0_0_12px_rgba(0,0,0,0.6)]
            hover:shadow-[0_0_18px_rgba(168,85,247,0.7)]
            hover:scale-[1.05] active:scale-[0.98]
            transition-all duration-200 ease-out
          "
                >
                    Órdenes
                </button>
            </div>

            {/* COLUMNA CENTRAL — SUBPANTALLA 4×4 */}
            <div className="flex-1 bg-[#0c1424]/80 backdrop-blur-md p-4 rounded-3xl overflow-y-auto shadow-[0_0_25px_rgba(0,0,0,0.7)] border border-[#1f2937]">
                {activeCategory ? (
                    <>
                        <h2 className="text-xl font-bold mb-3 text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]">
                            {activeCategory}
                        </h2>

                        <div className="grid grid-cols-4 gap-3">
                            {categories[activeCategory].map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => addItem(opt)}
                                    className="
                    bg-[#111827]
                    rounded-2xl p-3 text-xs font-semibold text-left
                    shadow-[0_0_14px_rgba(0,0,0,0.8)]
                    hover:shadow-[0_0_18px_rgba(255,0,0,0.6)]
                    hover:scale-[1.08] active:scale-[0.95]
                    hover:bg-[#0f172a]
                    transition-all duration-150 ease-out
                    border border-[#1f2937]
                  "
                                >
                                    <div className="text-[0.8rem] mb-1 text-red-400 font-bold drop-shadow-[0_0_4px_rgba(255,0,0,0.6)]">
                                        {opt.name}
                                    </div>
                                    <div className="text-[0.75rem] text-red-300 font-bold drop-shadow-[0_0_4px_rgba(255,0,0,0.6)]">
                                        ${opt.price.toFixed(2)}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </>
                ) : (
                    <p className="text-lg opacity-60 text-cyan-100">
                        Selecciona una categoría para ver los productos…
                    </p>
                )}
            </div>

            {/* COLUMNA DERECHA — TICKET + BOTONES */}
            <div className="w-[28%] bg-[#0b1220]/90 backdrop-blur-md p-4 rounded-3xl flex flex-col shadow-[0_0_25px_rgba(0,0,0,0.7)] border border-[#111827]">

                <div className="mb-3 pb-3 border-b border-[#1f2937]">
                    <h2 className="text-lg font-bold text-cyan-300 mb-1">
                        Cliente
                    </h2>
                    <p className="text-sm text-cyan-100">
                        {customerName || "Sin nombre"}
                    </p>
                    <p className="text-xs text-cyan-200/70">
                        {customerPhone || "Sin teléfono"}
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto bg-[#050814] p-3 rounded-2xl shadow-inner border border-[#111827]">
                    {items.length === 0 && (
                        <p className="text-xs text-cyan-200/50">
                            No hay productos en la orden.
                        </p>
                    )}

                    {items.map((item, i) => (
                        <div key={i} className="mb-2">
                            <div
                                className="flex justify-between text-xs text-red-400 font-semibold drop-shadow-[0_0_4px_rgba(255,0,0,0.6)] cursor-pointer"
                                onClick={() => setModifierPanel({ open: true, index: i })}
                            >
                                <span>
                                    {item.quantity || 1}x {item.name}
                                </span>
                                <span>
                                    $
                                    {(
                                        item.price * (item.quantity || 1) +
                                        (item.modifiers || []).reduce(
                                            (mAcc, m) => mAcc + (m.price || 0),
                                            0
                                        )
                                    ).toFixed(2)}
                                </span>
                            </div>

                            {item.modifiers?.map((m, idx) => (
                                <div
                                    key={idx}
                                    className="text-[0.65rem] text-red-300 ml-4 drop-shadow-[0_0_4px_rgba(255,0,0,0.6)]"
                                >
                                    • {m.name} {m.price > 0 ? `+${m.price.toFixed(2)}` : ""}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="mt-3 text-xs text-cyan-100 space-y-1">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Tax:</span>
                        <span>${(total * 0.07).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-base mt-1 text-yellow-300 drop-shadow-[0_0_6px_rgba(250,204,21,0.7)]">
                        <span>Total:</span>
                        <span>${(total * 1.07).toFixed(2)}</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4">
                    <button
                        className="
              bg-gradient-to-br from-[#22c55e] to-[#4ade80]
              text-white rounded-2xl p-3 text-xs font-bold
              shadow-[0_0_14px_rgba(34,197,94,0.7)]
              hover:shadow-[0_0_18px_rgba(74,222,128,0.9)]
              hover:scale-[1.05] active:scale-[0.97]
              transition-all duration-200 ease-out
            "
                        onClick={sendOrder}
                    >
                        SEND
                    </button>

                    <button
                        className="
              bg-gradient-to-br from-[#facc15] to-[#fde047]
              text-black rounded-2xl p-3 text-xs font-bold
              shadow-[0_0_14px_rgba(250,204,21,0.7)]
              hover:shadow-[0_0_18px_rgba(253,224,71,0.9)]
              hover:scale-[1.05] active:scale-[0.97]
              transition-all duration-200 ease-out
            "
                    >
                        SEND & PRINT
                    </button>

                    <button
                        className="
              bg-gradient-to-br from-[#fb7185] to-[#f97373]
              text-white rounded-2xl p-3 text-xs font-bold
              shadow-[0_0_14px_rgba(248,113,113,0.7)]
              hover:shadow-[0_0_18px_rgba(248,113,113,0.9)]
              hover:scale-[1.05] active:scale-[0.97]
              transition-all duration-200 ease-out
            "
                    >
                        VOID
                    </button>

                    <button
                        className="
              bg-gradient-to-br from-[#4b5563] to-[#6b7280]
              text-white rounded-2xl p-3 text-xs font-bold
              shadow-[0_0_14px_rgba(55,65,81,0.7)]
              hover:shadow-[0_0_18px_rgba(107,114,128,0.9)]
              hover:scale-[1.05] active:scale-[0.97]
              transition-all duration-200 ease-out
            "
                    >
                        CANCEL
                    </button>

                    <button
                        className="
              bg-gradient-to-br from-[#1f6feb] to-[#3b82f6]
              text-white rounded-2xl p-3 text-xs font-bold
              shadow-[0_0_14px_rgba(59,130,246,0.7)]
              hover:shadow-[0_0_18px_rgba(59,130,246,0.9)]
              hover:scale-[1.05] active:scale-[0.97]
              transition-all duration-200 ease-out
            "
                        onClick={clearOrder}
                    >
                        CLEAR
                    </button>

                    <button
                        onClick={() => setShowSettingsScreen(true)}
                        className="
    bg-gradient-to-br from-[#ef4444] to-[#f97373]
    text-white rounded-2xl p-3 text-sm font-bold w-full
    shadow-[0_0_16px_rgba(248,113,113,0.7)]
    hover:shadow-[0_0_20px_rgba(248,113,113,0.9)]
    hover:scale-[1.03] active:scale-[0.97]
    transition-all duration-200 ease-out
  "
                    >
                        ⚙️ Ajustes
                    </button>


                </div>
            </div>

            {/* PANEL CLIENTE */}
            {showClientPanel && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                    <div className="bg-[#0b1220] border border-cyan-500/40 p-6 rounded-3xl w-[400px] shadow-[0_0_30px_rgba(34,211,238,0.6)]">
                        <h2 className="text-xl font-bold mb-4 text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]">
                            Datos del Cliente
                        </h2>

                        <input
                            type="text"
                            placeholder="Nombre"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="bg-[#111827] p-2 rounded-xl w-full mb-3 text-sm text-cyan-100 border border-[#1f2937] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />

                        <input
                            type="text"
                            placeholder="Dirección"
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            className="bg-[#111827] p-2 rounded-xl w-full mb-3 text-sm text-cyan-100 border border-[#1f2937] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />

                        <input
                            type="text"
                            placeholder="Teléfono"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            className="bg-[#111827] p-2 rounded-xl w-full mb-3 text-sm text-cyan-100 border border-[#1f2937] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />

                        <button
                            onClick={saveClient}
                            className="
                bg-gradient-to-br from-[#22c55e] to-[#4ade80]
                text-white rounded-2xl p-3 text-sm font-bold w-full
                shadow-[0_0_16px_rgba(34,197,94,0.7)]
                hover:shadow-[0_0_20px_rgba(74,222,128,0.9)]
                hover:scale-[1.03] active:scale-[0.97]
                transition-all duration-200 ease-out
              "
                        >
                            Guardar Cliente
                        </button>

                        <button
                            onClick={() => setShowClientPanel(false)}
                            className="
                bg-gradient-to-br from-[#ef4444] to-[#f97373]
                text-white rounded-2xl p-3 text-sm font-bold w-full mt-2
                shadow-[0_0_16px_rgba(248,113,113,0.7)]
                hover:shadow-[0_0_20px_rgba(248,113,113,0.9)]
                hover:scale-[1.03] active:scale-[0.97]
                transition-all duration-200 ease-out
              "
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}

            {/* PANEL CLIENTES GUARDADOS */}
            {showCustomerDB && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                    <div className="bg-[#0b1220] border border-cyan-500/40 p-6 rounded-3xl w-[450px] max-h-[80vh] overflow-y-auto shadow-[0_0_30px_rgba(34,211,238,0.6)]">
                        <h2 className="text-xl font-bold mb-4 text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]">
                            Clientes Guardados
                        </h2>

                        <input
                            type="text"
                            placeholder="Buscar cliente..."
                            value={customerSearch}
                            onChange={(e) => setCustomerSearch(e.target.value)}
                            className="bg-[#111827] p-2 rounded-xl w-full mb-4 text-sm text-cyan-100 border border-[#1f2937] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />

                        {filteredCustomers.map((client, i) => (
                            <div
                                key={i}
                                className="
                  bg-[#050814] p-3 rounded-2xl mb-3 border border-[#1f2937]
                  shadow-[0_0_12px_rgba(0,0,0,0.7)]
                "
                            >
                                <p className="font-bold text-sm text-cyan-100">
                                    {client.nombre}
                                </p>
                                <p className="text-xs text-cyan-200/80">
                                    {client.direccion}
                                </p>
                                <p className="text-xs text-cyan-200/80">
                                    {client.telefono}
                                </p>
                                <p className="text-[0.65rem] text-cyan-300/60 mt-1">
                                    {client.fecha}
                                </p>
                            </div>
                        ))}

                        <button
                            onClick={() => setShowCustomerDB(false)}
                            className="
                bg-gradient-to-br from-[#ef4444] to-[#f97373]
                text-white rounded-2xl p-3 text-sm font-bold w-full mt-2
                shadow-[0_0_16px_rgba(248,113,113,0.7)]
                hover:shadow-[0_0_20px_rgba(248,113,113,0.9)]
                hover:scale-[1.03] active:scale-[0.97]
                transition-all duration-200 ease-out
              "
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}

            {/* PANEL ÓRDENES GUARDADAS */}
            {showOrders && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                    <div className="bg-[#0b1220] border border-purple-500/40 p-6 rounded-3xl w-[450px] max-h-[80vh] overflow-y-auto shadow-[0_0_30px_rgba(168,85,247,0.6)]">
                        <h2 className="text-xl font-bold mb-4 text-purple-300 drop-shadow-[0_0_6px_rgba(168,85,247,0.7)]">
                            Órdenes Guardadas
                        </h2>

                        {orders.map((order, i) => (
                            <div
                                key={i}
                                className="
                  bg-[#050814] p-3 rounded-2xl mb-3 border border-[#1f2937]
                  shadow-[0_0_12px_rgba(0,0,0,0.7)]
                "
                            >
                                <p className="font-bold text-sm text-purple-100">
                                    {order.cliente || "Sin nombre"}
                                </p>
                                <p className="text-xs text-purple-200/80">
                                    {order.direccion}
                                </p>
                                <p className="text-xs text-purple-200/80">
                                    {order.telefono}
                                </p>
                                <p className="text-[0.65rem] text-purple-300/60 mt-1">
                                    {order.fecha}
                                </p>

                                <button
                                    onClick={() => editOrder(i)}
                                    className="
                    bg-gradient-to-br from-[#3b82f6] to-[#60a5fa]
                    text-white rounded-2xl p-2 text-xs font-bold w-full mt-2
                    shadow-[0_0_14px_rgba(59,130,246,0.7)]
                    hover:shadow-[0_0_18px_rgba(59,130,246,0.9)]
                    hover:scale-[1.03] active:scale-[0.97]
                    transition-all duration-200 ease-out
                  "
                                >
                                    Editar Orden
                                </button>
                            </div>
                        ))}

                        <button
                            onClick={() => setShowOrders(false)}
                            className="
                bg-gradient-to-br from-[#000000] to-[#000000]
                text-white rounded-2xl p-3 text-sm font-bold w-full mt-2
                shadow-[0_0_16px_rgba(248,113,113,0.7)]
                hover:shadow-[0_0_20px_rgba(248,113,113,0.9)]
                hover:scale-[1.03] active:scale-[0.97]
                transition-all duration-200 ease-out
              "
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}

            {/* PANEL MODIFICADORES */}
            {modifierPanel.open && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                    <div className="bg-[#0b1220] border border-red-500/40 p-6 rounded-3xl w-[420px] shadow-[0_0_30px_rgba(255,0,0,0.6)]">
                        <h2 className="text-xl font-bold mb-4 text-red-400 drop-shadow-[0_0_6px_rgba(255,0,0,0.7)]">
                            Modificadores
                        </h2>

                        {/* Fijos */}
                        <h3 className="text-sm font-bold text-red-300 mb-2">Fijos</h3>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                            {fixedModifiers.map((mod, i) => (
                                <button
                                    key={i}
                                    onClick={() => addModifier(mod)}
                                    className="
              bg-white text-black rounded-xl p-2 text-xs font-bold
              hover:bg-gray-200 hover:scale-[1.05]
              shadow-[0_0_10px_rgba(0,0,0,0.4)]
              transition-all
            "
                                >
                                    {mod.name} {mod.price > 0 ? `+${mod.price}` : ""}
                                </button>
                            ))}
                        </div>

                        {/* Por categoría */}
                        <h3 className="text-sm font-bold text-black-300 mb-2">Por categoría</h3>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                            {fixedModifiers.map((mod, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        if (selectedHalf) {
                                            addModifier({ name: `${mod.name} (${selectedHalf})`, price: mod.price });
                                            setSelectedHalf(null);
                                        } else {
                                            addModifier(mod);
                                        }
                                    }}
                                    className="
      bg-white !text-black rounded-xl p-2 text-xs font-bold
      hover:bg-gray-200 hover:scale-[1.05]
      shadow-[0_0_10px_rgba(0,0,0,0.4)]
      transition-all
    "
                                >
                                    {mod.name} {mod.price > 0 ? `+${mod.price}` : ""}
                                </button>
                            ))}

                        </div>


                        {/* MITADES */}
                        <h3 className="text-sm font-bold text-black-300 mb-2">Mitades (Half & Half)</h3>
                        <div className="grid grid-cols-3 gap-2 mb-4">

                            <button
                                onClick={() => setSelectedHalf("L")}
                                className="
      bg-white text-black rounded-xl p-2 text-xs font-bold
      hover:bg-gray-200 hover:scale-[1.05]
      shadow-[0_0_10px_rgba(0,0,0,0.4)]
      transition-all
    "
                            >
                                L Half
                            </button>

                            <button
                                onClick={() => setSelectedHalf("R")}
                                className="
      bg-white text-black rounded-xl p-2 text-xs font-bold
      hover:bg-gray-200 hover:scale-[1.05]
      shadow-[0_0_10px_rgba(0,0,0,0.4)]
      transition-all
    "
                            >
                                R Half
                            </button>

                            <button
                                onClick={() => setSelectedHalf("Whole")}
                                className="
      bg-white text-black rounded-xl p-2 text-xs font-bold
      hover:bg-gray-200 hover:scale-[1.05]
      shadow-[0_0_10px_rgba(0,0,0,0.4)]
      transition-all
    "
                            >
                                Whole
                            </button>

                        </div>


                        <button
                            onClick={() => setModifierPanel({ open: false, index: null })}
                            className="
          bg-gradient-to-br from-[#ef4444] to-[#f97373]
          text-white rounded-2xl p-3 text-sm font-bold w-full
          shadow-[0_0_16px_rgba(248,113,113,0.7)]
          hover:shadow-[0_0_20px_rgba(248,113,113,0.9)]
          hover:scale-[1.03] active:scale-[0.97]
          transition-all duration-200 ease-out
        "
                        >
                            Cerrar
                        </button>


                    </div>
                </div>
            )}


            {showSettingsScreen && (
                <div className="absolute inset-0 bg-black/60 flex justify-center items-center z-50">

                    <div className="bg-[#0b1220] w-[300px] p-5 rounded-2xl shadow-xl flex flex-col border border-red-500/40">

                        <h1 className="text-xl font-bold mb-4 text-red-500 text-center">
                            Ajustes
                        </h1>

                        <div className="flex flex-col gap-3">

                            {/* MODO CLARO */}
                            <button
                                onClick={() => setTheme("light")}
                                className="bg-gray-800 hover:bg-gray-700 p-3 rounded-xl text-left text-red-400 font-bold"
                            >
                                Modo Claro
                            </button>

                            {/* MODO OSCURO */}
                            <button
                                onClick={() => setTheme("dark")}
                                className="bg-gray-800 hover:bg-gray-700 p-3 rounded-xl text-left text-red-400 font-bold"
                            >
                                Modo Oscuro
                            </button>

                            {/* PRIVACIDAD */}

                            {/* PANTALLA INTERNA DE PRIVACIDAD */}
{showPrivacyScreen && (
  <div className="absolute inset-0 bg-black/60 flex justify-center items-center z-50">

    <div className="bg-[#0b1220] w-[320px] p-6 rounded-2xl shadow-xl border border-red-500/40 flex flex-col">

      <h1 className="text-xl font-bold mb-4 text-red-500 text-center">
        Privacidad
      </h1>

      <p className="text-red-300 text-sm mb-4 leading-relaxed">
        Aquí puedes agregar tu información de privacidad, términos,
        manejo de datos, políticas internas o cualquier texto que quieras
        mostrar al usuario dentro del POS.
      </p>

      <p className="text-red-400 text-xs mb-6">
        *Esta pantalla es interna, no usa rutas y no recarga la página.*
      </p>

      <button
        onClick={() => setShowPrivacyScreen(false)}
        className="bg-red-600 hover:bg-red-500 p-3 rounded-xl font-bold text-white"
      >
        Cerrar
      </button>

    </div>
  </div>
)}

                            <button
                                onClick={() => setShowPrivacyScreen(true)}
                                className="bg-gray-800 hover:bg-gray-700 p-3 rounded-xl text-left text-red-400 font-bold"
                            >
                                Privacidad
                            </button>


                            {/* PANTALLA */}

                            {showAdmin && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
    <div className="bg-gray-900 text-red-400 p-6 rounded-xl w-[380px] shadow-2xl border border-white/10">
      
      <h2 className="text-xl font-bold mb-4">Panel de Administración</h2>

      <p className="text-sm opacity-80 mb-6">
        Opciones avanzadas del sistema POS.
      </p>

      <div className="space-y-3">
        <button className="w-full bg-gray-700 py-2 rounded-lg hover:bg-gray-600 transition">
          Usuarios
        </button>

        <button className="w-full bg-gray-700 py-2 rounded-lg hover:bg-gray-600 transition">
          Reportes
        </button>

        <button className="w-full bg-gray-700 py-2 rounded-lg hover:bg-gray-600 transition">
          Inventario
        </button>
      </div>

      <button
        onClick={() => setShowAdmin(false)}
        className="mt-6 w-full bg-red-600 py-2 rounded-lg hover:bg-red-500 transition"
      >
        Cerrar
      </button>
    </div>
  </div>
)}

                       <button
    onClick={() => setShowAdmin(true)}
    className="bg-gray-800 hover:bg-gray-700 p-3 rounded-xl text-left text-red-400 font-bold"
>
    Admin
</button>


                        </div>

                        {/* BOTÓN CERRAR */}
                        <button
                            onClick={() => setShowSettingsScreen(false)}
                            className="mt-6 bg-red-600 hover:bg-red-500 p-3 rounded-xl font-bold text-white"
                        >
                            Cerrar
                        </button>

                    </div>
                </div>
            )}





        </div>
    );
}