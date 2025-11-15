import React from 'react';
export default function TableList({books}) {
return (
<div className="table-list">
<table>
<thead>
<tr>
<th>Title</th>
<th>Author</th>
<th>Year</th>
<th>Genre</th>
<th>Rating</th>
</tr>
</thead>
<tbody>
{books.map((b) => (
<tr key={b.id}>
<td>{b.title}</td>
<td>{b.author}</td>
<td>{b.publicationYear}</td>
<td>{b.genre}</td>
<td>{b.rating}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}