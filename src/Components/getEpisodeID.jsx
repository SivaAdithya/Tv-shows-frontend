import { useParams } from 'react-router-dom';

import { useEffect, useState } from 'react';

export default function () {
  const { query } = useParams();
  const arr = query.split(',');
  const season = arr[0];
  const episode = arr[1];

  return (
    <div>
      <div>Hi</div>
    </div>
  );
}
