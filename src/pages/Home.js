import React, { useState } from 'react';
import useFetch from '../hooks/useFetch';
import SearchBar from '../components/SearchBar/SearchBar';
import SearchResults from '../components/SearchResults/SearchResults';

function Home() {
  const [artist, setArtist] = useState("Coldplay");

  const url = `https://corsproxy.io/?https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${artist}`;
  const { data, loading, error, refetch } = useFetch(url);

  const handleSearch = (term) => {
    setArtist(term);
  };

  // Transformación de datos
  const albums = data?.album?.map(album => ({
    id: album.idAlbum,
    titulo: album.strAlbum,
    artista: album.strArtist,
    imagen: album.strAlbumThumb
  })) || [];

  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      {loading && <p>Cargando...</p>}

      {error && (
        <div>
          <p>{error}</p>
          <button onClick={refetch}>Reintentar</button>
        </div>
      )}

      {!loading && !error && (
        <SearchResults songs={albums} />
      )}
    </div>
  );
}


export default Home;