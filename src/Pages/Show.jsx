import { useParams } from 'react-router-dom';
import ShowDetail from '../Components/ShowDetail.jsx';

import '../CSS/Show.css';
import Episodes from '../Components/Episodes.jsx';

export default function Show() {
  const { id } = useParams();
  console.log(id);
  return (
    <div className="show-main">
      <ShowDetail id={id} />
      <Episodes id={id} />
    </div>
  );
}
