import { useRef, useState } from "react";
import type { Gif } from "../interfaces/gif.interface";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";

// const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }

    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
    gifsCache.current[term] = gifs;
  };

  const handleSearch = async (query: string) => {
    const newQuery = query.trim().toLocaleLowerCase();
    if (newQuery.length === 0) return;
    if (previousTerms.includes(newQuery)) return;
    setPreviousTerms([newQuery, ...previousTerms].slice(0, 8));

    const gifs = await getGifsByQuery(newQuery);
    setGifs(gifs);

    gifsCache.current[query] = gifs;
  };

  return {
    // Values
    gifs,
    previousTerms,

    // Methods
    handleTermClicked,
    handleSearch,
  };
};
