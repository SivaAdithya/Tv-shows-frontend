import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

import '../CSS/Search.css';

import Cards from '../Components/Card.jsx';
import { Container } from 'react-bootstrap';
export default function Search() {
  const { name } = useParams();

  const [data, setData] = useState();
  const [error, setError] = useState(false);

  useEffect(() => {
    const getEpisodeByName = async () => {
      try {
        const response = await axios.get(
          `https://api.tvmaze.com/singlesearch/shows?q=${name}`
        );
        setData(response.data);
      } catch (err) {
        console.log(err);
        setError(true);
      }
    };
    getEpisodeByName();
  }, [name]);
  if (error) return <div className="search-main">Error Occured</div>;
  if (!data) return <div className="search-main">Searching.....</div>;
  return (
    <div className="search-main">
      <Container>
        <div>Showing Results for {name} </div>
        <Cards
          key={data.id}
          name={data.name}
          id={data.id}
          image={data.image.original}
          rating={data.rating.average}
          genres={data.genres}
          language={data.language}
        />
      </Container>
    </div>
  );
}
