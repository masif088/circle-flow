"use client";
import Categories from "@/components/ecommerce/products/productDetails/Categories";
import ClothsDetails from "@/components/ecommerce/products/productDetails/clothsDetails";
import ImageSlider from "@/components/ecommerce/products/productDetails/ImageSlider";
import ProductDetails from "@/components/ecommerce/products/productDetails/productDetails";
import { useAppDispatch } from "@/redux/hooks";
import { fetchProductApiData } from "@/redux/reducers/ProductSlice";
import { useEffect } from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchProductApiData());
  }, [dispatch]);

  return (
    <Container fluid>
      <div>
        <Row className="product-page-main p-0">
          <ImageSlider />
          <ProductDetails />
          <Categories />
          <ClothsDetails />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
