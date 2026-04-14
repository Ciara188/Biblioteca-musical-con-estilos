import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SongDetail from './pages/SongDetail';
import Header from './components/Header/Header'; 

function App() {
  return (
    <>
      <Header /> {}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/song/:id" element={<SongDetail />} />
      </Routes>
    </>
  );
}

export default App;
