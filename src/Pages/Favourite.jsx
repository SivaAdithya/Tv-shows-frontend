import '../CSS/Favourite.css';

import { useShowContext } from '../Context/showContext.jsx';

import { useEffect, useState } from 'react';
import axios from 'axios';

import { Container, Row } from 'react-bootstrap';
import Cards from '../Components/Card';

export default function Favourite() {
  const { favourite } = useShowContext();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getShows = async () => {
      if (favourite.length == 0) {
        setData([]);
      } else {
        setLoading(true);
        try {
          const response = await Promise.all(
            favourite.map((fId) =>
              axios.get(`https://api.tvmaze.com/shows/${fId}`)
            )
          );
          const res = response.map((r) => r.data);
          console.log(response.data);
          setData(res);
        } catch (err) {
          console.log(err);
        }
        setLoading(false);
      }
    };
    getShows();
  }, [favourite]);

  if (loading) return <div className="favourite-main">Loading....</div>;
  if (favourite.length > 0) {
    return (
      <div className="favourite-main">
        <div>Favourites</div>
        <Container>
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
  } else {
    return (
      <div className="favourite-main">
        <div>No favourites yet</div>
      </div>
    );
  }
}
