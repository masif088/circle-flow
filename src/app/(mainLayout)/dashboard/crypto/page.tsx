"use client";
import Activities from "@/components/dashboard/crypto/Activities";
import AverageSalePrices from "@/components/dashboard/crypto/AverageSalePrices";
import BuySellCoins from "@/components/dashboard/crypto/BuySellCoins";
import CryptoCard from "@/components/dashboard/crypto/CryptoCard";
import CurrencyWidgets from "@/components/dashboard/crypto/CurrencyWidgets";
import MarketGraph from "@/components/dashboard/crypto/MarketGraph";
import MyCurrencies from "@/components/dashboard/crypto/MyCurrencies";
import MyPortfolio from "@/components/dashboard/crypto/MyPortfolio";
import TopPerformers from "@/components/dashboard/crypto/TopPerformers";
import Transactions from "@/components/dashboard/crypto/Transactions";
import YourBalance from "@/components/dashboard/crypto/YourBalance";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-4">
      <Row>
        <Col xxl="3" xl="4" className="box-col-4">
          <Row>
            <CryptoCard />
            <Transactions />
          </Row>
        </Col>
        <Col xxl="6" xl="8" className="box-col-8e">
          <Row>
            <CurrencyWidgets />
            <MarketGraph />
            <MyCurrencies />
            <BuySellCoins />
          </Row>
        </Col>
        <Col xxl="3" className="box-col-12">
          <Row className="box-order">
            <YourBalance />
            <MyPortfolio />
            <Activities />
          </Row>
        </Col>
        <AverageSalePrices />
        <TopPerformers />
      </Row>
    </Container>
  );
};

export default Page;
