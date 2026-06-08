import { StockMarketOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import React from "react";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const StockMarket = () => {
  return (
    <Col sm="12" className="box-col-12">
      <div className="donut-chart-widget">
        <Card>
          <CardHeader>
            <h5>Stock Market</h5>
          </CardHeader>
          <CardBody>
            <div>
              <Chart options={StockMarketOption} series={StockMarketOption.series} type="candlestick" height={450} />
            </div>
          </CardBody>
        </Card>
      </div>
    </Col>
  );
};

export default StockMarket;
