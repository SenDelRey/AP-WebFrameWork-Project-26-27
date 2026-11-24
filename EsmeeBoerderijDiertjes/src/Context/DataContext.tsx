import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";

import type { Bunny as Item } from "../Data/types";
const ITEM_TABLE = "bunnies";

interface IDataContext {
  items: Item[];
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export const DataContext = createContext<IDataContext>({
  items: [],
  loading: false,
  error: null,
  reload: () => {},
});

const DataProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const userId = session?.user.id;

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState<number>(0);

  useEffect(() => {
    // Niemand ingelogd: niets tonen
    if (!userId) {
      setItems([]);
      return;
    }

    let cancel = false;
    const loadData = async () => {
      setLoading(true);
      setError(null);

      const itemsResult = await supabase.from(ITEM_TABLE).select("*").order("name");
      if (cancel) return;

      if (itemsResult.error) {
        setError(itemsResult.error.message);
      } else {
        setItems(itemsResult.data);
      }
      setLoading(false);
    };
    loadData();

    return () => {
      cancel = true;
    };
  }, [userId, trigger]);

  const reload = () => {
    setTrigger((trigger) => trigger + 1);
  };

  return (
    <DataContext.Provider
      value={{
        items: items,
        loading: loading,
        error: error,
        reload: reload,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;