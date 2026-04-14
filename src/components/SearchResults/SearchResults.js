import React from 'react';
import Song from '../Song/Song';
import { Container, Grid } from './SearchResults.styles';

function SearchResults({ songs }) {
  return (
    <Container>
      <h2>Resultados</h2>

      <Grid>
        {songs.map(song => (
          <Song key={song.id} song={song} />
        ))}
      </Grid>
    </Container>
  );
}

export default SearchResults;