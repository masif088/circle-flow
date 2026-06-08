"use client";
import BarChart from "@/components/charts/chartJsChart/BarChart";
import DoughnutChart from "@/components/charts/chartJsChart/DoughnutChart";
import LineChart from "@/components/charts/chartJsChart/LineChart";
import LineGraph from "@/components/charts/chartJsChart/LineGraph";
import PolarChart from "@/components/charts/chartJsChart/PolarChart";
import RadarGraph from "@/components/charts/chartJsChart/RadarGraph";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BarChart />
        <LineGraph />
        <RadarGraph />
        <LineChart />
        <DoughnutChart />
        <PolarChart />
      </Row>
    </Container>
  );
};

export default Page;
