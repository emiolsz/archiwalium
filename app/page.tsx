export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-100 py-12 px-4">

      {/* PANEL WYSZUKIWANIA */}

      <section className="w-full max-w-3xl mx-auto mb-10 bg-white rounded-xl shadow-lg p-8 border border-stone-200">

        <h1 className="text-3xl font-serif text-center">
          Odszukaj historię
        </h1>

        <p className="text-center text-stone-500 mt-2 mb-8">
          Odnajdź osobę, wydarzenie lub pamiątkę z historii rodziny.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block text-sm font-semibold mb-2">
              Osoba
            </label>

            <input
              type="text"
              placeholder="np. Helena Nowicka"
              className="w-full border border-stone-300 rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Rok
            </label>

            <input
              type="text"
              placeholder="np. 1942"
              className="w-full border border-stone-300 rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Wydarzenie
            </label>

            <select className="w-full border border-stone-300 rounded-lg p-3">
              <option>Dowolne</option>
              <option>Urodzenie</option>
              <option>Chrzest</option>
              <option>Ślub</option>
              <option>Obóz</option>
              <option>Powrót</option>
              <option>Szkoła</option>
              <option>Wojsko</option>
              <option>Praca</option>
              <option>Przeprowadzka</option>
              <option>Śmierć</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Materiał
            </label>

            <select className="w-full border border-stone-300 rounded-lg p-3">
              <option>Dowolny</option>
              <option>Fotografia</option>
              <option>Dokument</option>
              <option>List</option>
              <option>Pocztówka</option>
              <option>Pamiątka</option>
              <option>Nagranie</option>
              <option>Film</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-2">
              Miejsce
            </label>

            <input
              type="text"
              placeholder="np. Józefów"
              className="w-full border border-stone-300 rounded-lg p-3"
            />
          </div>

        </div>

        <div className="mt-8 text-center">

          <button className="bg-stone-800 hover:bg-stone-700 text-white px-8 py-3 rounded-lg transition">
            Odszukaj
          </button>

        </div>

      </section>

      {/* KARTA */}

      <article className="w-full max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        <div className="h-72 bg-stone-300 flex items-center justify-center text-stone-600 text-2xl">
          Tutaj będzie zdjęcie
        </div>

        <div className="p-8">

          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
            Fotografia
          </p>

          <h2 className="text-4xl font-serif mt-2">
            Ślub Heleny i Jana
          </h2>

          <div className="grid grid-cols-2 gap-6 mt-8 text-sm">

            <div>
              <p className="font-semibold">Data</p>
              <p>12 czerwca 1954</p>
            </div>

            <div>
              <p className="font-semibold">Miejsce</p>
              <p>Józefów</p>
            </div>

            <div>
              <p className="font-semibold">Osoby</p>
              <p>Helena, Jan</p>
            </div>

            <div>
              <p className="font-semibold">Źródło</p>
              <p>Archiwum rodzinne</p>
            </div>

          </div>

          <hr className="my-8" />

          <h3 className="text-2xl font-serif mb-4">
            Historia
          </h3>

          <p className="leading-8 text-stone-700">
            Fotografia przedstawia dzień ślubu Heleny i Jana. Zachowała się w
            rodzinnym albumie przez wiele lat i jest jednym z najstarszych
            świadectw historii rodziny. W przyszłości opis zostanie zastąpiony
            prawdziwą historią pochodzącą z Archiwalium.
          </p>

        </div>

      </article>

    </main>
  );
}