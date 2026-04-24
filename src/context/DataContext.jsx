import { createContext, useContext, useState } from "react";
import { initialData } from "../data/initialData";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setData] = useState(initialData);

  // Convenience helper for updating a single section immutably.
  const updateSection = (section, patch) => {
    setData((prev) => ({ ...prev, [section]: { ...prev[section], ...patch } }));
  };

  return (
    <DataContext.Provider value={{ data, setData, updateSection }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside <DataProvider>");
  return ctx;
}
