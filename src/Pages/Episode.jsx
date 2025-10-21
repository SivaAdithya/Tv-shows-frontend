import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import axios from 'axios';

import '../CSS/Episode.css';

export default function Episode() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState();
  const [error, setError] = useState(false);
  const prevId = Math.max(0, id - 1);
  const nextId = Number(id) + 1;
  const [showPrev, setShowPrev] = useState(true);
  useEffect(() => {
    const getEpisodeDetails = async () => {
      try {
        const response = await axios.get(
          `https://api.tvmaze.com/episodes/${id}`
        );
        let fetchedData = response.data;
        Object.keys(fetchedData).map((key) => {
          if (!fetchedData[key]) fetchedData[key] = 'information not available';
        });
        setData(fetchedData);
        if (response.data.number == 1 && response.data.season == 1)
          setShowPrev(false);
        else setShowPrev(true);
      } catch (err) {
        setError(true);
        console.log(err);
      }
    };
    getEpisodeDetails();
  }, [id]);

  function showFunc() {
    let getShowId = data._links.show.href.split('/');
    const showId = getShowId[getShowId.length - 1];
    if (showId) {
      navigate(`/show/${showId}`);
    }
  }

  async function prevEpisodeFunc() {
    let curEp = Number(data.number);
    let curSeason = Number(data.season);
    let getShowId = data._links.show.href.split('/');
    const showId = getShowId[getShowId.length - 1];
    let eId = data.id;
    if (curEp == 1) {
      curSeason = curSeason - 1;
      curEp = 1;
    } else {
      curEp = curEp - 1;
    }
    try {
      const response = await axios.get(
        `https://api.tvmaze.com/shows/${showId}/episodebynumber?season=${curSeason}&number=${curEp}`
      );
      if (response.data.id) eId = response.data.id;
    } catch (err) {
      console.log(err);
      alert('Episode Not available...Returning to show page');
      showFunc();
    }
    navigate(`/episode/${eId}`);
  }

  async function nextEpisodeFunc() {
    let curEp = Number(data.number);
    let curSeason = Number(data.season);
    let getShowId = data._links.show.href.split('/');
    const showId = getShowId[getShowId.length - 1];
    let eId = data.id;
    curEp = curEp + 1;
    try {
      const response = await axios.get(
        `https://api.tvmaze.com/shows/${showId}/episodebynumber?season=${curSeason}&number=${curEp}`
      );
      if (response.data.id) eId = response.data.id;
    } catch (err) {
      console.log(err);
      alert('Episode Not available...Returning to show page');
      showFunc();
    }
    navigate(`/episode/${eId}`);
  }

  if (!data) return <div className="episode-content">Loading....</div>;
  if (error) return <div className="episode-content">ERROR</div>;
  return (
    <div className="episode-content">
      <Container>
        <Row>
          <Col lg={3} xl={3} className="episode-image">
            <img src={data.image.original} alt="image" />
          </Col>
          <Col
            lg={{ span: 8, offset: 1 }}
            xl={{ span: 8, offset: 1 }}
            className="episode-info"
          >
            <div className="episode-name">
              <h2>{data.name}</h2>
            </div>
            <h4>Rating</h4>
            <div className="episode-rating">{data.rating.average}</div>
            <h4>Show</h4>
            <div className="about-show">
              {data._links.show.name} Season {data.season} Episode {data.number}
            </div>
            <h4>Episode Information</h4>
            <div className="episode-time-info">
              <div className="episode-aired">
                Aired on {data.airdate} at {data.airtime}
              </div>
              <div className="runtime">Runtime of {data.runtime} minutes</div>
            </div>
            <h4>Summary</h4>
            <div
              className="episode-summary"
              dangerouslySetInnerHTML={{ __html: data.summary }}
            />
          </Col>
        </Row>
        <div className="episode-link">
          {showPrev && (
            <div className="episode-nav">
              <button className="button-common" onClick={prevEpisodeFunc}>
                Previous Episode
              </button>
            </div>
          )}
          <button className="button-common" onClick={showFunc}>
            Show Details{' '}
          </button>
          <div className="episode-nav">
            <button className="button-common" onClick={nextEpisodeFunc}>
              Next Episode
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
