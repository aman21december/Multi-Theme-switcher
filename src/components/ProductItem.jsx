import React, { useState } from "react";
import Rating from "react-rating";
import "@fortawesome/fontawesome-free/css/all.min.css";
const ProductItem = ({ product }) => {
    const [expanded,setExpanded] = useState(false)
    const toggleReadMore = () => setExpanded(!expanded);
  return (
    <div className="w-[253px] p-2 border rounded shadow flex flex-col items-center">
      <img
        src={product.image}
        alt={product.title}
        className="w-[100px] h-[100px] object-contain mb-2"
      />
      <h1 className="text-lg text-center font-bold">
        {product.title}{" "}
        {
          <Rating
            initialRating={product?.rating.rate || 0}
            readonly
            emptySymbol={
              <i className="far fa-star" style={{ color: "#ffb829" }} />
            }
            fullSymbol={
              <i className="fas fa-star" style={{ color: "#ffb829" }} />
            }
          />
        }
      </h1>
      <h1 className="text-sm text-center font-bold">₹{product.price}</h1>
      <h1 className="text-sm">{product.category}</h1>
      <h1 className={`text-sm mt-2 text-center break-words ${!expanded ? 'clamp-2' : ''}`}>{product.description}</h1>
       {product.description.split(' ').length > 10 && (
        <button
          className="text-blue-500 text-sm mt-1"
          onClick={toggleReadMore}
        >
          {expanded ? 'Read less' : 'Read more'}
        </button>
      )}
    </div>
  );
};

export default ProductItem;
