"use client";
import ApexCommonChart from "@/components/charts/apexChart";
import { AreaSpalineChartTitle, BarChartTitle, BasicAreaChartTitle, BubbleChartTitle, CandlestickChartTitle, ColumnChartTitle, DonutChartTitle, MixedChartTitle, PieChartTitle, RadarChartTitle, RadialBarChartTitle, SteplineChartTitle } from "@/constants";
import { AreaSpalineChart, BarChart, BasicAreaCharts, BubbleChart, CandleStickChart, ColumnChart, DonutChart, LineWithAnnotationChart, MixedChart, PieChart, RadarCharts, RadialBarChart, SteplineChart } from "@/data/charts/ApexChart";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <ApexCommonChart title={BasicAreaChartTitle} data={BasicAreaCharts} />
        <ApexCommonChart title={AreaSpalineChartTitle} data={AreaSpalineChart} />
        <ApexCommonChart title={BarChartTitle} data={BarChart} />
        <ApexCommonChart title={ColumnChartTitle} data={ColumnChart} />
        <ApexCommonChart title={BubbleChartTitle} data={BubbleChart} colClass="col-xl-6 box-col-6" />
        <ApexCommonChart title={SteplineChartTitle} data={SteplineChart} colClass="col-xl-6 box-col-6" />
        <ApexCommonChart title={ColumnChartTitle} data={LineWithAnnotationChart} colClass="col-xl-12 box-col-12" />
        <ApexCommonChart title={PieChartTitle} data={PieChart} colClass="box-col-6 col-xl-6" height={250} />
        <ApexCommonChart title={DonutChartTitle} data={DonutChart} colClass="box-col-6 col-xl-6" height={250} />
        <ApexCommonChart title={MixedChartTitle} data={MixedChart} colClass="col-xl-12 box-col-12" />
        <ApexCommonChart title={CandlestickChartTitle} data={CandleStickChart} colClass="col-xl-12 box-col-12" />
        <ApexCommonChart title={RadarChartTitle} data={RadarCharts} id="radarchart" />
        <ApexCommonChart title={RadialBarChartTitle} data={RadialBarChart} />
      </Row>
    </Container>
  );
};

export default Page;
