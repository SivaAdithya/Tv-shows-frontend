import { useEffect, useState } from 'react';
import axios from 'axios';

import { Container, Row, Col } from 'react-bootstrap';

export default function ShowDetail({ id }) {
  const [show, setShow] = useState(null);
  const [error, setError] = useState();
  useEffect(() => {
    const getShowDetails = async () => {
      console.log('Getting show details inside');
      try {
        const response = await axios.get(`https://api.tvmaze.com/shows/${id}`);
        setShow(response.data);
        console.log(response.data);
      } catch (err) {
        setError(err);
        console.log(error);
      }
    };
    getShowDetails();
  }, [id]);
  if (!show) return <div>Loading....</div>;
  return (
    <div>
      <Container>
        <Row>
          <Col lg={3} xl={3} className="show-image">
            <img src={show.image.original} />
          </Col>
          <Col
            lg={{ span: 8, offset: 1 }}
            xl={{ span: 8, offset: 1 }}
            className="show-info"
          >
            <div className="show-name">
              <h2>{show.name}</h2>
              Favorite
            </div>
            <h4>Language</h4>
            <div className="show-lang">{show.language}</div>
            <h4>Genres</h4>
            <div className="show-genre">
              <ul>
                {show.genres.map((val, index) => (
                  <li key={index}>{val}</li>
                ))}
              </ul>
            </div>
            <h4>Rating</h4>
            <div className="show-rating">{show.rating.average}</div>
            <div className="show-start">
              Premeired on {show.premiered}
              <div className="status">Status - {show.status}</div>
            </div>
            <div className="show-schedule">
              <h4>Schedule</h4>
              <div>
                Every {show.schedule.days.map((val) => val)} at{' '}
                {show.schedule.time} {show.network.country.timezone}
              </div>
            </div>
            <h4>Summary</h4>
            <div
              className="show-summary"
              dangerouslySetInnerHTML={{ __html: show.summary }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}
