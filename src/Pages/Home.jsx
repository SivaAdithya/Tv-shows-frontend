import '../CSS/Home.css';

import { useEffect, useState } from 'react';
import axios from 'axios';

import { Container, Row } from 'react-bootstrap';
import Cards from '../Components/Card';

export default function Home() {
  const [data, setData] = useState([]);
  const [error, setError] = useState();
  useEffect(() => {
    const getShows = async () => {
      console.log('Getting shows');
      let res = [];
      for (let id = 1; id < 101; id++) {
        try {
          const temp = await axios.get(`https://api.tvmaze.com/shows/${id}`);
          if (temp.data.status === '404') continue;
          res.push(temp.data);
        } catch (err) {
          console.log(err);
        }
      }
      setData(res);
    };
    getShows();
  }, []);

  if (data.length < 90) return <div className="home-main">Loading....</div>;

  return (
    <div className="home-main">
      <Container>
        {error && <div style={{ color: 'red' }}>Error: {error.message}</div>}
        <div className="show-content">
          <Row className="card-row">
            {data.map((value) => (
              <Cards
                key={value.id}
                name={value.name}
                id={value.id}
                image={value.image.original}
                rating={value.rating.average}
                genres={value.genres}
                language={value.language}
              />
            ))}
          </Row>
        </div>
      </Container>
    </div>
  );
}
