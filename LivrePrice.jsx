import React from "react";

function LivrePrice({price}) {
  return (
    <div className="livre-price"
    style={{textAlign:'center'}} >
      Prix : {price} Dh
    </div>
  );
}

export default LivrePrice;
