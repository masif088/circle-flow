import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { Progress, Card, CardHeader, CardBody, Col } from "reactstrap";
import CountUp from "react-countup";
import dynamic from "next/dynamic";
import { OpenSalesOrdersOption } from "@/data/dashboard/Logistics";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const OpenSalesOrders = () => {
  return (
    <Col xl="4" md="6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Open Sales Orders</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 sales-order">
          <h3>
            <span className="counter">
              <CountUp end={890000} />
            </span>
          </h3>
          <div className="common-space">
            <span>82.5% boxes converted to loads</span>
            <span className="total-sale">75,000</span>
          </div>
          <div className="common-space">
            <div className="progress">
              <Progress bar color="primary" value={58} />
            </div>
            <span>Pending Boxes</span>
          </div>
          <div className="sales-order-chart">
            <div>
              <Chart
                options={OpenSalesOrdersOption}
                series={OpenSalesOrdersOption.series}
                type="area"
                height={OpenSalesOrdersOption.chart?.height}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OpenSalesOrders;
