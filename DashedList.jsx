import React from 'react';
export default function DashedList({books}) {
return (
<div className="dashed-list">
{books.map((b) => (
<div key={b.id}>- {b.title} ({b.author} – {b.publicationYear})</div>
))}</div>
);
}