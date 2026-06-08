import React from "react";
import CommonDropdown from "../default/CommonDropdown";
import dynamic from "next/dynamic";
import { SalesOption } from "@/data/dashboard/Crm";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Sales = () => {
  return (
    <Col md="6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <div>
              <h5>Sales</h5>
              <span className="f-w-500 c-o-light">Last 6 Month</span>
            </div>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody>
          <div className="sales-chart-wrapper">
            <div>
              <Chart options={SalesOption} series={SalesOption.series} type="radar" height={282} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Sales;
