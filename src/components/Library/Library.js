import React from 'react';
import Song from '../Song/Song';
//import './Library.css';

function Library({ songs }) {
  return (
    <div className="library">
      <h2>Mi Biblioteca</h2>

      {songs.length === 0 ? (
        <p>No hay canciones aún</p>
      ) : (
        songs.map(song => (
          <Song key={song.id + '-lib'} song={song} />
        ))
      )}
    </div>
  );
}

export default Library;