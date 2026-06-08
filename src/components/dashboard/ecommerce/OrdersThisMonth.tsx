import React from "react";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import dynamic from "next/dynamic";
import { ChartSalesReport } from "@/data/dashboard/ECommerce";
import CommonDropdown from "./CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const OrdersThisMonth = () => {
  return (
    <Col xxl="4" sm="6" className="box-col-6 ord-xl-i box-ord-1">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Orders This Month</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="light-card balance-card d-inline-block">
            <h4 className="mb-0">
              $12,000 <span className="f-light f-14">(15,080 To Goal)</span>
            </h4>
          </div>
          <div className="order-wrapper">
            <div>
              <Chart options={ChartSalesReport} series={ChartSalesReport.series} type="line" height={235} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrdersThisMonth;
