import { szafaArchiwalna } from "./data";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-100 py-12 px-4">
      
      {/* SEKCJA INTRO / WSTĘP */}
      <header className="w-full max-w-3xl mx-auto text-center mb-12">
        <div className="inline-block bg-stone-200 text-stone-800 text-xs px-3 py-1 rounded-full uppercase tracking-widest mb-4">
          Archiwum Cyfrowe
        </div>
        <h1 className="text-5xl font-serif font-bold text-stone-900 tracking-tight">
          Archiwalium
        </h1>
        <p className="mt-4 text-lg text-stone-600 max-w-xl mx-auto leading-relaxed">
          Witaj w przestrzeni pamięci rodzinnej. Poniżej znajduje się zawartość cyfrowej szafy oraz panel wyszukiwania.
        </p>
      </header>

      {/* PANEL WYSZUKIWANIA */}
      <section className="w-full max-w-3xl mx-auto mb-10 bg-white rounded-xl shadow-lg p-8 border border-stone-200">
        <h2 className="text-3xl font-serif text-center mb-2">Odszukaj historię</h2>
        <p className="text-center text-stone-500 mb-8">
          Odnajdź osobę, wydarzenie lub pamiątkę z historii rodziny.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Osoba</label>
            <input type="text" placeholder="np. Helena Nowicka" className="w-full border border-stone-300 rounded-lg p-3" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Rok</label>
            <input type="text" placeholder="np. 1942" className="w-full border border-stone-300 rounded-lg p-3" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Wydarzenie</label>
            <select className="w-full border border-stone-300 rounded-lg p-3">
              <option>Dowolne</option>
              <option>Urodzenie</option>
              <option>Chrzest</option>
              <option>Ślub</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Materiał</label>
            <select className="w-full border border-stone-300 rounded-lg p-3">
              <option>Dowolny</option>
              <option>Fotografia</option>
              <option>Dokument</option>
            </select>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="bg-stone-800 hover:bg-stone-700 text-white px-8 py-3 rounded-lg transition">
            Odszukaj
          </button>
        </div>
      </section>

      {/* LISTA PRZEDMIOTÓW Z SZAFY */}
      <div className="w-full max-w-3xl mx-auto space-y-10">
        {szafaArchiwalna.map((item) => (
          <article key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-stone-200">
            <div className="h-72 bg-stone-800 flex items-center justify-center text-stone-400 p-6">
              <div className="text-center">
                <img src={item.zdjecieUrl} alt={item.tytul} className="h-16 mx-auto mb-4 opacity-50" />
                <p className="text-sm italic">Podgląd dokumentu z szafy ({item.typ})</p>
              </div>
            </div>

            <div className="p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{item.typ}</p>
              <h3 className="text-4xl font-serif mt-2">{item.tytul}</h3>

              <div className="grid grid-cols-2 gap-6 mt-8 text-sm">
                <div>
                  <p className="font-semibold">Data</p>
                  <p>{item.data}</p>
                </div>
                <div>
                  <p className="font-semibold">Miejsce</p>
                  <p>{item.miejsce}</p>
                </div>
                <div>
                  <p className="font-semibold">Osoby</p>
                  <p>{item.osoby}</p>
                </div>
                <div>
                  <p className="font-semibold">Źródło</p>
                  <p>{item.zrodlo}</p>
                </div>
              </div>

              <hr className="my-8" />
              <h4 className="text-2xl font-serif mb-4">Historia</h4>
              <p className="leading-8 text-stone-700">{item.opis}</p>
            </div>
          </article>
        ))}
      </div>

    </main>
  );
}
