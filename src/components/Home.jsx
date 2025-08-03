import React from "react";
import ProductItem from "./ProductItem";
import useProducts from "../hooks/useProducts";
import { useDispatch, useSelector } from "react-redux";
import store from "../utils/store";
import { toggleMenu } from "../utils/appSlice";

const Home = () => {
  useProducts();
  const products = useSelector((store) => store.product.products);
  const dispatch = useDispatch();
  const theme = useSelector((store) => store.app.theme);
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };
  if (!products) return <div>Loading...</div>;

  if (theme === "theme1") {
    return (
      <ul>
        {products.map((product) => {
          return (
            <li key={product.id} className="border border-gray-500 shadow">
              {product.title} ₹{product.price}
            </li>
          );
        })}
      </ul>
    );
  }

  if (theme === "theme2") {
    return isMenuOpen === false ? (
      <div className="h-full bg-black text-white min-h-screen">
        <div>
          <img
            className="h-12 p-2"
            src="https://53.fs1.hubspotusercontent-na1.net/hub/53/hubfs/What%20is%20a%20Hamburger%20Button.png?width=225&name=What%20is%20a%20Hamburger%20Button.png"
            alt="hamburger menu"
            onClick={() => {
              toggleMenuHandler();
            }}
          />
        </div>
      </div>
    ) : (
      <div>
        <div>
          {" "}
          <img
            className="h-12 p-2"
            src="https://53.fs1.hubspotusercontent-na1.net/hub/53/hubfs/What%20is%20a%20Hamburger%20Button.png?width=225&name=What%20is%20a%20Hamburger%20Button.png"
            alt="hamburger menu"
            onClick={() => {
              toggleMenuHandler();
            }}
          />
        </div>

        <div className="p-5 m-2  shadow-lg w-2/12 max-h-full">
          <ul>
            {products.map((product) => {
              return <li key={product.id}>{product.title}</li>;
            })}
          </ul>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap">
      {products.map((product) => {
        return <ProductItem key={product.id} product={product} />;
      })}
    </div>
  );
};

export default Home;
