import '../CSS/Header.css';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const Navigate = useNavigate();
  const [search, setSearch] = useState();
  function handleKey(e) {
    if (e.key == 'Enter') searchFunc();
  }
  function searchFunc() {
    Navigate(`/search/${search}`);
  }

  return (
    <div className="header-main">
      <h1>DTV</h1>
      <h4>Find all the information about your favorite tv shows!</h4>
      <div className="nav-bar-main">
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/fav">Favorites</a>
          </li>
        </ul>
        <div className="search">
          <input
            type="text"
            placeholder="Search"
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKey}
          />
          <i class="bi bi-search"></i>
        </div>
      </div>
    </div>
  );
}
