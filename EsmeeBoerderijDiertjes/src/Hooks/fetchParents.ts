import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { BunnyParent } from "@/types/types";

export const useBunnyParents = (bunnyId?: string) => {
  const [parents, setParents] = useState<BunnyParent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchParents = useCallback(async () => {
    if (!bunnyId) {
      setParents([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from("bunny_parents")
      .select("*")
      .eq("bunny_id", bunnyId);

    if (fetchError) {
      setError(fetchError.message);
      setParents([]);
    } else {
      setParents((data as BunnyParent[]) ?? []);
    }

    setLoading(false);
  }, [bunnyId]);

  useEffect(() => {
    fetchParents();
  }, [fetchParents]);

  const dad = parents.find((p) => p.gender === "Ram") ?? null;
  const mom = parents.find((p) => p.gender === "Voedster") ?? null;

  return {
    parents,
    dad,
    mom,
    loading,
    error,
    refetch: fetchParents,
  };
};