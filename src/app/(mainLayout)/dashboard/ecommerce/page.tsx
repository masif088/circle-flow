"use client";
import BestSellers from "@/components/dashboard/ecommerce/BestSellers";
import DiscoverPro from "@/components/dashboard/ecommerce/DiscoverPro";
import MonthlyProfits from "@/components/dashboard/ecommerce/MonthlyProfits";
import OrderOverview from "@/components/dashboard/ecommerce/OrderOverview";
import OrdersThisMonth from "@/components/dashboard/ecommerce/OrdersThisMonth";
import PaymentEarnings from "@/components/dashboard/ecommerce/PaymentEarnings";
import RecentOrders from "@/components/dashboard/ecommerce/RecentOrders";
import RecentTransactions from "@/components/dashboard/ecommerce/RecentTransactions";
import StockReport from "@/components/dashboard/ecommerce/StockReport";
import TitleBox from "@/components/dashboard/ecommerce/TitleBox";
import TopCategories from "@/components/dashboard/ecommerce/TopCategories";
import TopCustomer from "@/components/dashboard/ecommerce/TopCustomer";
import TotalEarnings from "@/components/dashboard/ecommerce/TotalEarnings";
import TrendingProducts from "@/components/dashboard/ecommerce/TrendingProducts";
import WebsiteTraffic from "@/components/dashboard/ecommerce/WebsiteTraffic";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-2">
      <Row className="size-column">
        <Col xxl="10" md="12" className="box-col-12 grid-ed-12">
          <Row>
            <TitleBox />
            <TotalEarnings />
            <TopCustomer />
            <OrdersThisMonth />
            <MonthlyProfits />
            <RecentTransactions />
            <DiscoverPro />
            <WebsiteTraffic />
            <RecentOrders />
          </Row>
        </Col>
        <TopCategories />
        <OrderOverview />
        <StockReport />
        <BestSellers />
        <PaymentEarnings />
        <TrendingProducts />
      </Row>
    </Container>
  );
};

export default Page;
