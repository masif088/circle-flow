"use client";
import ProductFeatures from "@/components/ecommerce/products/productGrid/productFeatures";
import ProductGrid from "@/components/ecommerce/products/productGrid/productGrid";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProductApiData } from "@/redux/reducers/ProductSlice";
import { useEffect } from "react";
import { Container } from "reactstrap";

const Page = () => {
  const { sideBarOn } = useAppSelector((state) => state.filterData);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProductApiData());
  }, [dispatch]);

  return (
    <Container fluid className={`product-wrapper ${sideBarOn ? "sidebaron" : ""}`}>
      <div className="product-grid">
        <ProductFeatures />
        <ProductGrid />
      </div>
    </Container>
  );
};

export default Page;
