import React from "react";

function LivreImg({image}) {
  return (
    <div >
        <img src={image} alt="photo" className="livre-img" />
    </div>
  );
}

export default LivreImg;
