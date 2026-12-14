import { useState, useEffect } from "react";

const TARIFLER = [
  { ad: "Menemen", malzemeler: ["yumurta", "domates", "biber"] },
  { ad: "Pilav", malzemeler: ["pirinç", "tereyağı"] },
  { ad: "Omlet", malzemeler: ["yumurta", "peynir"] },
  { ad: "Makarna", malzemeler: ["makarna", "domates"] },
  { ad: "Mercimek Çorbası", malzemeler: ["mercimek", "soğan", "havuç"] },
  { ad: "Patates Kızartması", malzemeler: ["patates", "yağ"] },
  { ad: "Sütlaç", malzemeler: ["süt", "pirinç", "şeker"] },
];

function kucuk(s) {
  return s.toLocaleLowerCase("tr");
}

export default function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("dolap");
    return saved ? JSON.parse(saved) : [];
  });
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    localStorage.setItem("dolap", JSON.stringify(items));
  }, [items]);

  function addItem(e) {
    e.preventDefault();
    if (!name || !date) return;
    setItems([...items, { id: Date.now(), name, date }]);
    setName("");
    setDate("");
  }

  function removeItem(id) {
    setItems(items.filter((i) => i.id !== id));
  }

  function daysLeft(d) {
    return Math.ceil((new Date(d) - new Date()) / 86400000);
  }

  const sorted = [...items].sort((a, b) => new Date(a.date) - new Date(b.date));

  const elimdekiler = items.map((i) => kucuk(i.name));

  const oneriler = TARIFLER.map((t) => {
    const eksikler = t.malzemeler.filter(
      (m) => !elimdekiler.some((e) => e.split(" ").includes(m))
    );
    return { ...t, eksikler, var: t.malzemeler.length - eksikler.length };
  })
    .filter((t) => t.var > 0)
    .sort((a, b) => a.eksikler.length - b.eksikler.length);

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">🥕 Dolap Şefi</h1>

      <form onSubmit={addItem} className="flex gap-2 mb-6">
        <input
          className="border rounded p-2 flex-1"
          placeholder="Malzeme"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="date"
          className="border rounded p-2"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button className="bg-green-600 text-white rounded px-3">Ekle</button>
      </form>

      <ul className="space-y-2 mb-8">
        {sorted.map((i) => {
          const d = daysLeft(i.date);
          const renk = d <= 3 ? "bg-red-100 border-red-400" : "bg-green-50";
          return (
            <li key={i.id} className={"flex justify-between items-center p-3 rounded border " + renk}>
              <span>
                {i.name} <small>({d} gün kaldı)</small>
              </span>
              <button onClick={() => removeItem(i.id)}>🗑</button>
            </li>
          );
        })}
      </ul>

      <h2 className="text-2xl font-bold mb-3">🍳 Tarif Önerileri</h2>
      {oneriler.length === 0 && (
        <p className="text-gray-500">Malzeme ekleyince tarifler burada çıkar.</p>
      )}
      <ul className="space-y-2">
        {oneriler.map((t) => {
          const tamam = t.eksikler.length === 0;
          const renk = tamam ? "bg-green-100 border-green-500" : "bg-yellow-50 border-yellow-400";
          return (
            <li key={t.ad} className={"p-3 rounded border " + renk}>
              <strong>{t.ad}</strong>
              <div className="text-sm">
                {tamam ? "Yapabilirsin! ✅" : "Eksik: " + t.eksikler.join(", ")}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}