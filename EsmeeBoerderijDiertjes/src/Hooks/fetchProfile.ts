import { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/Context/AuthContext";
import { supabase } from "@/lib/supabase";
import type { UserProfile } from "@/types/types";

export function useFetchProfile() {
  const { session } = useContext(AuthContext);
  const userId = session?.user.id;

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState<number>(0);

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      return;
    }

    let cancel = false;
    const loadProfile = async () => {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (cancel) return;

      if (fetchError && fetchError.code !== "PGRST116") {
        setError(fetchError.message);
      } else {
        setProfile((data as UserProfile) ?? null);
      }
      setLoading(false);
    };

    loadProfile();

    return () => {
      cancel = true;
    };
  }, [userId, trigger]);

  const reload = () => {
    setTrigger((prev) => prev + 1);
  };

  return { profile, loading, error, reload };
}
