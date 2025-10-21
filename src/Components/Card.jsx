import '../CSS/Card.css';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

import { Col } from 'react-bootstrap';

import { useShowContext } from '../Context/showContext.jsx';

export default function Cards(prop) {
  const id = prop.id;

  const { isFav, addFav, removeFav } = useShowContext();
  const fav = isFav(id);

  function clickEvent() {
    console.log('clicked');
    if (!isFav(id)) {
      addFav(id);
    } else {
      removeFav(id);
    }
  }

  return (
    <Col lg={4} xl={3} className="card-main">
      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={prop.image} className="card-img" />
        <Card.Body className="card-first-row">
          <Card.Title className="card-title">{prop.name}</Card.Title>
          <i
            className={`bi bi-heart${fav ? '-fill' : ''} favorite`}
            onClick={clickEvent}
          ></i>
        </Card.Body>
        <ListGroup className="list-group-flush">
          <ListGroup.Item>{prop.language}</ListGroup.Item>
          <ListGroup.Item>
            <ul className="card-list">
              {prop.genres.map((value, index) => (
                <li key={index}>{value}</li>
              ))}
            </ul>
          </ListGroup.Item>
          <ListGroup.Item>{prop.rating}</ListGroup.Item>
        </ListGroup>
        <Card.Body>
          <Card.Link className="card-link" href={`/show/${id}`}>
            More Information
          </Card.Link>
        </Card.Body>
      </Card>
    </Col>
  );
}
