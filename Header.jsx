import React from 'react';
import myLogo from './myLogo.jpg'

export default function Header() {
return (
<div>
<img src={myLogo} alt="" className='header_img' />
<h1 className='header_title'>DEVOFS202 Biblio</h1>
</div>
);
}