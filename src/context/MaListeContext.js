import { createContext, useContext, useState } from "react";

const MaListeContext = createContext(null);

export function MaListeProvider({ children }) {
  const [maListe, setMaListe] = useState([]);

  function ajouter(serie) {
    setMaListe([...maListe, serie]);
  }

  function retirer(id) {
    setMaListe(maListe.filter((s) => s.id !== id));
  }

  function estDansLaListe(id) {
    return maListe.some((s) => s.id === id);
  }

  return (
    <MaListeContext.Provider value={{ maListe, ajouter, retirer, estDansLaListe }}>
      {children}
    </MaListeContext.Provider>
  );
}

export function useMaListe() {
  return useContext(MaListeContext);
}