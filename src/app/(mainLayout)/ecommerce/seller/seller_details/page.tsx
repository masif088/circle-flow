"use client";
import AllProducts from "@/components/ecommerce/seller/sellerDetails/AllProducts";
import RecentOrders from "@/components/ecommerce/seller/sellerDetails/RecentOrders";
import RightSideBar from "@/components/ecommerce/seller/sellerDetails/rightSideBar";
import SalesOverview from "@/components/ecommerce/seller/sellerDetails/SalesOverview";
import SellerDetailsOverview from "@/components/ecommerce/seller/sellerDetails/SellerDetailsOverview";
import TopSellingProducts from "@/components/ecommerce/seller/sellerDetails/TopSellingProducts";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="seller-details-wrapper">
      <Row>
        <SellerDetailsOverview />
        <Col xl="9" className="ord-xxl-3 box-ord-3 box-col-12 xl-100">
          <Row>
            <SalesOverview />
            <TopSellingProducts />
            <RecentOrders />
            <AllProducts />
          </Row>
        </Col>
        <RightSideBar />
      </Row>
    </Container>
  );
};

export default Page;
