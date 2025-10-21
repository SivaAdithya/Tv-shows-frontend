import { Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import Header from './Components/Header';
import Show from './Pages/Show';
import Episode from './Pages/Episode';
import Search from './Pages/Search';
import Favourite from './Pages/Favourite';
import { ShowProvider } from './Context/showContext';

function App() {
  return (
    <>
      <ShowProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/show/:id" element={<Show />} />
          <Route path="/episode/:id" element={<Episode />} />
          <Route path="/search/:name" element={<Search />} />
          <Route path="/fav" element={<Favourite />} />
        </Routes>
      </ShowProvider>
    </>
  );
}

export default App;
