import "server-only";
import en from "@/lib/dictionaries/en.json";
import type { Dictionary } from "@/types/dictionary";

export const getDictionary = (): Dictionary => en;
