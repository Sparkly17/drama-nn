import React from 'react';
import { Link } from 'react-router-dom';
import { naDnePhoto } from '../repertoire.js';

const related = [
  ['Мещане', 'Драма · 16+', 'meshchane'],
  ['На дне', 'Драма · 16+', 'na-dne'],
  ['Егор Булычов', 'Драма · 16+', 'egor-bulychov'],
  ['Старший сын', 'Комедия · 12+', 'starshiy-syn'],
];

export default function RelatedShows({ linkNaDne = true }) {
  return (
    <section>
      <h2>Похожие спектакли</h2>
      <div className="show-related">
        {related.map(([title, description, image]) => (
          <article key={title}>
            <img src={image === 'na-dne' ? naDnePhoto : './photos/figma-' + image + '.png'} alt="" loading="lazy" />
            <h3>{image === 'na-dne' && linkNaDne ? <Link to="/spectacles/na-dne">{title}</Link> : title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
