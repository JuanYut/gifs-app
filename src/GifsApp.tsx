import { useGifs } from "./gifs/hooks/useGifs";
import CustomHeader from "./shared/components/CustomHeader";
import SearchBar from "./shared/components/SearchBar";
import PreviousSearches from "./gifs/components/PreviousSearches";
import GifList from "./gifs/components/GifList";

const GifsApp = () => {
  const { gifs, previousTerms, handleSearch, handleTermClicked } = useGifs();

  return (
    <>
      {/* HEADER */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre y comparte el gif perfecto"
      />

      {/* SEARCH */}
      <SearchBar placeholder="Busca lo que quieras..." onQuery={handleSearch} />

      {/* PREVIOUS SEARCHES */}
      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* GIF LIST   */}
      <GifList gifs={gifs} />
    </>
  );
};

export default GifsApp;
