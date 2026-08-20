export interface ArchiwalnyPrzedmiot {
  id: string;
  typ: 'Fotografia' | 'Dokument' | 'List' | 'Pamiątka';
  tytul: string;
  data: string;
  miejsce: string;
  osoby: string;
  zrodlo: string;
  opis: string;
  zdjecieUrl: string;
}

export const szafaArchiwalna: ArchiwalnyPrzedmiot[] = [
  {
    id: "1",
    typ: "Fotografia",
    tytul: "Ślub Heleny i Jana",
    data: "12 czerwca 1954",
    miejsce: "Józefów",
    osoby: "Helena, Jan",
    zrodlo: "Archiwum rodzinne",
    opis: "Fotografia przedstawia dzień ślubu Heleny i Jana. Zachowała się w rodzinnym albumie przez wiele lat i jest jednym z najstarszych świadectw historii rodziny.",
    zdjecieUrl: "/window.svg"
  },
  {
    id: "2",
    typ: "Dokument",
    tytul: "Stary akt notarialny",
    data: "1923",
    miejsce: "Warszawa",
    osoby: "Antoni Nowicki",
    zrodlo: "Szuflada w szafie",
    opis: "Oryginalny dokument potwierdzający nabycie ziemi przez pradziadka po powrocie.",
    zdjecieUrl: "/file.svg"
  }
];
