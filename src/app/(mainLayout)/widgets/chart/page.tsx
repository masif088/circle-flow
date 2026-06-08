"use client";
import CryptoAnnotations from "@/components/widgets/chart/CryptoAnnotations";
import CryptocurrencyPrices from "@/components/widgets/chart/CryptocurrencyPrices";
import Finance from "@/components/widgets/chart/Finance";
import LiveProducts from "@/components/widgets/chart/LiveProducts";
import MonthlyHistory from "@/components/widgets/chart/MonthlyHistory";
import MonthlySales from "@/components/widgets/chart/MonthlySales";
import OrderStatus from "@/components/widgets/chart/OrderStatus";
import OrderStatusProcesses from "@/components/widgets/chart/OrderStatusProcesses";
import SkillStatus from "@/components/widgets/chart/SkillStatus";
import StockMarket from "@/components/widgets/chart/StockMarket";
import TopChart from "@/components/widgets/chart/TopChart";
import Turnover from "@/components/widgets/chart/Turnover";
import Uses from "@/components/widgets/chart/Uses";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <TopChart />
      <Row>
        <MonthlyHistory />
        <SkillStatus />
        <OrderStatus />
      </Row>
      <Row>
        <LiveProducts />
        <Turnover />
        <CryptocurrencyPrices />
        <CryptoAnnotations />
      </Row>
      <Row>
        <StockMarket />
        <Finance />
        <OrderStatusProcesses />
        <MonthlySales />
        <Uses />
      </Row>
    </Container>
  );
};

export default Page;
