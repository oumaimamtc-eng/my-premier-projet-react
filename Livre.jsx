import React from 'react';
import LivreImg from './LivreImg';
import LivreTitle from './LivreTitle';
import LivrePrice from './LivrePrice';

export default function Livre({ book }) {
  return (
    <div className='livre_body'>
      <div className="livre_card">
        <LivreImg title={book.title} image={book.image} />
        <LivreTitle title={book.title} />
        <LivrePrice price={book.price} />
        <button>Read More ...</button>
      </div>
    </div>
  );
}
