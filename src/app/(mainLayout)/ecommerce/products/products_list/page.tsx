"use client";
import ProductList from "@/components/ecommerce/products/productList";
import ProductSidebar from "@/components/ecommerce/products/productSidebar/ProductSidebar";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchProductApiData } from "@/redux/reducers/ProductSlice";
import React, { useEffect } from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  const { sideBarOn } = useAppSelector((state) => state.filterData);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchProductApiData());
  }, [dispatch]);

  return (
    <Container fluid className={`product-wrapper ${sideBarOn ? "sidebaron" : ""}`}>
      <Row>
        <ProductSidebar />
        <ProductList />
      </Row>
    </Container>
  );
};

export default Page;
