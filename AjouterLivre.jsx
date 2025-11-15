import React, { useState } from 'react';
const genreOptions = ['Fantasy','Dystopian','Classic','Romance','Adventure','Historical Fiction','Philosophical Fiction'];


export default function AjouterLivre({ onAdd, onClose }) {
const [titre, setTitre] = useState('');
const [auteur, setAuteur] = useState('');
const [annee, setAnnee] = useState('');
const [genre, setGenre] = useState('Classic');
const [note, setNote] = useState('');
const [errors, setErrors] = useState({});


function validate() {
const e = {};
if (!titre.trim()) e.titre = 'Le titre est requis.';
if (!auteur.trim()) e.auteur = 'L\'auteur est requis.';
const y = Number(annee);
if (!annee || isNaN(y)) e.annee = 'Année invalide.';
else if (y <= 1500) e.annee = 'L\'année doit être > 1500.';
const r = Number(note);
if (!note || isNaN(r)) e.note = 'Note invalide.';
else if (r < 1 || r > 5) e.note = 'La note doit être entre 1 et 5.';
if (!genre) e.genre = 'Le genre est requis.';
setErrors(e);
return Object.keys(e).length === 0;
}


function handleSubmit(e) {
e.preventDefault();
if (!validate()) return;
const newBook = {
id: Date.now(),
title: titre.trim(),
author: auteur.trim(),
publicationYear: Number(annee),
genre,
rating: Number(note)
};
onAdd(newBook);
// reset
setTitre(''); setAuteur(''); setAnnee(''); setGenre('Classic'); setNote('');
}


function handleReset() {
setTitre(''); setAuteur(''); setAnnee(''); setGenre('Classic'); setNote(''); setErrors({});
}


return (
<form className="ajouter-form" onSubmit={handleSubmit}>
<div className="row">
<label>Titre</label>
<input value={titre} onChange={e => setTitre(e.target.value)} />
{errors.titre && <div className="error">{errors.titre}</div>}
</div>
<div className="row">
<label>Auteur</label>
<input value={auteur} onChange={e => setAuteur(e.target.value)} />
{errors.auteur && <div className="error">{errors.auteur}</div>}
</div>
<div className="row">
<label>Année de publication</label>
<input type="number" value={annee} onChange={e => setAnnee(e.target.value)} />
{errors.annee && <div className="error">{errors.annee}</div>}
</div>
<div className="row">
<label>Genre</label>
<select value={genre} onChange={e => setGenre(e.target.value)}>
{genreOptions.map(g => <option key={g} value={g}>{g}</option>)}
</select>
{errors.genre && <div className="error">{errors.genre}</div>}
</div>
<div className="row">
<label>Note (1-5)</label>
<input type="number" value={note} onChange={e => setNote(e.target.value)} min="1" max="5" step="0.1" />
{errors.note && <div className="error">{errors.note}</div>}
</div>
<div className="form-actions">
<button type="submit">Ajouter</button>
<button type="button" onClick={handleReset}>Réinitialiser</button>
<button type="button" onClick={onClose}>Fermer</button>
</div>
</form>
);
}