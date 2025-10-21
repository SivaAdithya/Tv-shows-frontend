import { useContext, createContext, useEffect, useState } from 'react';

const ShowContext = createContext();

export const useShowContext = () => useContext(ShowContext);

export const ShowProvider = ({ children }) => {
  const [favourite, setFavourite] = useState([]);

  useEffect(() => {
    const storedFav = localStorage.getItem('fav');
    if (storedFav) {
      setFavourite(JSON.parse(storedFav));
    }
  }, []);

  const addFav = (id) => {
    setFavourite((fav) => [...fav, id]);
  };

  const removeFav = (id) => {
    setFavourite((fav) => fav.filter((showId) => showId !== id));
  };

  const isFav = (id) => {
    console.log('checking for fav');
    console.log(favourite);
    return favourite.some((showId) => String(showId) == String(id));
  };

  useEffect(() => {
    localStorage.setItem('fav', JSON.stringify(favourite));
  }, [favourite]);

  const value = {
    favourite,
    addFav,
    removeFav,
    isFav,
  };

  return <ShowContext.Provider value={value}>{children}</ShowContext.Provider>;
};
