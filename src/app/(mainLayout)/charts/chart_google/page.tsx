"use client";
import ComboChart from "@/components/charts/googleChart/comboChart";
import GoogleCommonChart from "@/components/charts/googleChart/common/CommonChart";
import GanttChart from "@/components/charts/googleChart/ganttChart";
import { AreaChartTitle1, AreaChartTitle2, BarChart2Title, ColumnChartTitle1, ColumnChartTitle2, LineChartTitle, PieChart, WordTreeTitle } from "@/constants";
import { GoogleChartData } from "@/data/charts/GoogleChart";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <GoogleCommonChart data={GoogleChartData.areaChart1} bodyClass="p-0" divClass="chart-overflow" title={AreaChartTitle1} />
        <GoogleCommonChart data={GoogleChartData.areaChart2} bodyClass="p-0" divClass="chart-overflow" title={AreaChartTitle2} />
        <GoogleCommonChart data={GoogleChartData.columnChart1} divClass="chart-overflow" title={ColumnChartTitle1} />
        <GoogleCommonChart data={GoogleChartData.columnChart2} divClass="chart-overflow" title={ColumnChartTitle2} />
        <GanttChart />
        <GoogleCommonChart data={GoogleChartData.lineChart} title={LineChartTitle} divClass="chart-overflow" colClass="box-col-12" />
        <ComboChart />
        <GoogleCommonChart data={GoogleChartData.barChart2} title={BarChart2Title} colClass="col-xl-6 box-col-12" />
        <GoogleCommonChart data={GoogleChartData.wordTreeChart} divClass="word-tree" title={WordTreeTitle} colClass="col-xl-6 box-col-12" />
        <GoogleCommonChart data={GoogleChartData.pieChart1} bodyClass="p-0" divClass="chart-overflow" title={`${PieChart} 1`} />
        <GoogleCommonChart data={GoogleChartData.pieChart2} bodyClass="p-0" divClass="chart-overflow" title={`${PieChart} 2`} />
        <GoogleCommonChart data={GoogleChartData.pieChart3} bodyClass="p-0" divClass="chart-overflow" title={`${PieChart} 3`} />
        <GoogleCommonChart data={GoogleChartData.pieChart4} bodyClass="p-0" divClass="chart-overflow" title={`${PieChart} 4`} />
      </Row>
    </Container>
  );
};

export default Page;
