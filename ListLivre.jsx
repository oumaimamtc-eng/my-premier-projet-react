import React, { useState } from 'react';
import Livre from './Livre';
import AjouterLivre from './AjouterLivre';
import DashedList from './DashedList';
import TableList from './TableList';
import Header from './Header';

export default function ListLivre({ myBooks }) {
  const [books, setBooks] = useState(myBooks);
  const [genre, setGenre] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("none");
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const page_size=5;
  const genres = ["All", ...new Set(books.map(b => b.genre))];

  const filteredBooks = books
    .filter(b => (genre === "All" ? true : b.genre === genre))
    .filter(b => b.title.toLowerCase().includes(query.toLowerCase()));

  if (sort === "year") {
    filteredBooks.sort((a, b) => a.publicationYear - b.publicationYear);
  } else if (sort === "rating") {
    filteredBooks.sort((a, b) => b.rating - a.rating);
  }

  function handleAdd(newBook) {
setBooks(prev => [newBook, ...prev]);
setShowForm(false);
setPage(1);
}
const totalPages = (filteredBooks.length / page_size);

const currentPageBooks = filteredBooks.slice(
    (page - 1) * page_size,
    page * page_size
  );

function nextPage() {
    if (page < totalPages) setPage(page + 1);
  }

  function prevPage() {
    if (page > 1) setPage(page - 1);
  }

  function handleAdd(newBook) {
    setBooks(prev => [newBook, ...prev]);
    setShowForm(false);
    setPage(1);
  }
  return (
    <div className="list-container">
      <header className="header-filter">
          <Header/>
        <div className="filter-item">
          <label>Genre : </label>
          <select value={genre} onChange={e => setGenre(e.target.value)}>
            {genres.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <label>Recherche : </label>
          <div className="search-input">
               <span className="icon">🔍</span>
               <input 
               type="text"
               placeholder="Titre..."
               value={query}
               onChange={e => { setQuery(e.target.value); setPage(1); }}
               />
          </div>
          <label>Trier par : </label>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="none">Aucun</option>
            <option value="year">Année</option>
            <option value="rating">Note</option>
          </select>
        <button 
          className="btn-add"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Fermer" : "Ajouter"}
        </button>
            </div>
      </header>
      {showForm && (
        <AjouterLivre 
          onAdd={handleAdd} 
          onClose={() => setShowForm(false)} 
        />
      )}
      <div className="books-grid">
        {currentPageBooks.map(b => (
          <Livre key={b.id} book={b} />
        ))}
      </div>
     <section className="views">
          <h2>Dashed list</h2>
          <DashedList books={currentPageBooks} />

          <h2>Table view</h2>
          <TableList books={currentPageBooks} />
     </section>

        <div className="pagination">
        <button onClick={prevPage} disabled={page <= 1}>Previous</button>
        <span className="pager">
          ◀ ▶
        </span>
        <button onClick={nextPage} disabled={page >= totalPages}>Next</button>
      </div>
    </div>
  );
}
