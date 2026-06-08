import React from "react";
import CommonDropdown from "./CommonDropdown";
import dynamic from "next/dynamic";
import { SaleReport } from "@/data/dashboard/Default";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SalesReport = () => {
  return (
    <Col xxl="5" lg="6" className="ord-xl-9 ord-md-7 box-ord-7 box-col-6">
      <Card className="sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Sales Report</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <ul className="balance-data">
            <li>
              <span className="circle bg-primary"></span>
              <span className="c-light ms-1">Orders</span>
            </li>
            <li>
              <span className="circle bg-warning"> </span>
              <span className="c-light ms-1">Earnings</span>
            </li>
            <li>
              <span className="circle bg-secondary"> </span>
              <span className="c-light ms-1">Refunds</span>
            </li>
          </ul>
          <div>
            <ReactApexChart options={SaleReport} series={SaleReport.series} type="line" height={315} />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SalesReport;
