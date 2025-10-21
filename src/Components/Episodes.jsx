import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container } from 'react-bootstrap';

export default function Episodes({ id }) {
  const [data, setData] = useState([]);
  const [error, setError] = useState();
  useEffect(() => {
    const getEpisodes = async () => {
      try {
        const response = await axios.get(
          `https://api.tvmaze.com/shows/${id}/episodes`
        );
        setData(response.data);
        console.log(data);
      } catch (err) {
        setError(err);
        console.log(err);
      }
    };
    getEpisodes();
  }, []);

  if (!data) return <div className="episode-main">Loading....</div>;

  const groupBySeason = data.reduce((newData, curData) => {
    if (!newData[curData.season]) newData[curData.season] = [];
    newData[curData.season].push(curData);
    return newData;
  }, {});
  return (
    <div>
      <Container>
        <h2>Episodes</h2>
        <div className="episode-main">
          {data.length > 0 ? (
            Object.keys(groupBySeason).map((season) => (
              <div key={season}>
                <h4>Season {season}</h4>
                <ul>
                  {groupBySeason[season].map((ep) => (
                    <li key={ep.id}>
                      <div className="episode-detail">
                        <div className="epi-image">
                          <img src={ep.image.medium} />
                        </div>
                        <div className="epi-name">
                          <a href={`/episode/${ep.id}`}>{ep.name} </a>
                        </div>
                        <div className="epi-rating">{ep.rating.average}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <div>Loading...</div>
          )}
        </div>
      </Container>
    </div>
  );
}
