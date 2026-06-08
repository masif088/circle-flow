import { FinanceChart } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import React from "react";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Finance = () => {
  return (
    <Col xl="5" lg="12" className="box-col-12">
      <Card>
        <CardHeader>
          <h5>Finance</h5>
        </CardHeader>
        <CardBody>
          <div className="chart-container column-container">
            <div>
              <ReactApexChart options={FinanceChart} series={FinanceChart.series} type="line" height={350} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Finance;
