import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";
import type { Bunny as Item, UserProfile } from "../types/types";

const ITEM_TABLE = "bunnies";

interface IDataContext {
  items: Item[];
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

export const DataContext = createContext<IDataContext>({
  items: [],
  profile: null,
  loading: false,
  error: null,
  reload: () => {},
});

const DataProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const userId = session?.user.id;

  const [items, setItems] = useState<Item[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState<number>(0);

  useEffect(() => {
    if (!userId) {
      setItems([]);
      setProfile(null);
      return;
    }

    let cancel = false;
    const loadData = async () => {
      setLoading(true);
      setError(null);

      const [itemsResult, profileResult] = await Promise.all([
        supabase
          .from(ITEM_TABLE)
          .select(`
            *,
            medical (
              *,
              medications (*),
              vaccinations (*),
              veterinarian_visits (*)
            )
          `)
          .order("name"),
        supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
      ]);

      if (cancel) return;

      if (itemsResult.error) {
        console.log("Items error:", itemsResult.error.message);
        setError(itemsResult.error.message);
      } else {
        setItems(itemsResult.data);
      }

      if (profileResult.error) {
        console.log("Profile error:", profileResult.error.message);
        setError(profileResult.error.message);
      } else {
        setProfile(profileResult.data);
      }

      setLoading(false);
    };
    loadData();

    return () => {
      cancel = true;
    };
  }, [userId, trigger]);

  const reload = () => {
    setTrigger((t) => t + 1);
  };

  return (
    <DataContext.Provider
      value={{
        items,
        profile,
        loading,
        error,
        reload,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;