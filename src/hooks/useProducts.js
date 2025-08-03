import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProducts } from "../utils/productSlice";

const useProducts = () => {
  // Fetch Data from TMDB API and update store
  const dispatch = useDispatch();

  const products = useSelector((store) => store.product.products);
  

  const fetchProduct =useCallback( async () => {
    const data = await fetch("https://fakestoreapi.com/products");
    const json = await data.json();
    dispatch(addProducts(json));
  },[dispatch]);

  useEffect(() => {
    !products && fetchProduct();
  }, [fetchProduct,products]);
};

export default useProducts;
