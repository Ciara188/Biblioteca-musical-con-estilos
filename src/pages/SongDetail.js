import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

function SongDetail() {
  const { id } = useParams();

  const url = `https://corsproxy.io/?https://theaudiodb.com/api/v1/json/2/album.php?m=${id}`;
  const { data, loading, error } = useFetch(url);

  const album = data?.album?.[0];

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>{album.strAlbum}</h2>
      <p><strong>Artista:</strong> {album.strArtist}</p>
      <p><strong>Año:</strong> {album.intYearReleased}</p>
      <p>{album.strDescriptionEN}</p>
    </div>
  );
}

export default SongDetail;