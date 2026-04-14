import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Image, Title, Artist, Button } from './Song.styles';

function Song({ song, onAdd }) {
  return (
    <Card>
      <Image src={song.imagen} alt={song.titulo} />

      <Title>{song.titulo}</Title>
      <Artist>{song.artista}</Artist>

      <Link to={`/song/${song.id}`}>
        <Button primary>Ver detalle</Button>
      </Link>

      {onAdd && (
        <Button onClick={() => onAdd(song)}>
          + Biblioteca
        </Button>
      )}
    </Card>
  );
}

export default Song;