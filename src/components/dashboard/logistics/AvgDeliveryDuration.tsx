import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import dynamic from "next/dynamic";
import { AvgDeliveryOption } from "@/data/dashboard/Logistics";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AvgDeliveryDuration = () => {
  return (
    <Col xl="5" md="6">
      <Card className="delivery-chart sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Avg Delivery Duration</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="balance-data">
            <li>
              <span className="circle bg-primary"></span>
              <span className="c-light ms-1">On Time Delivery</span>
            </li>
            <li>
              <span className="circle bg-secondary"> </span>
              <span className="c-light ms-1">Late Delivery</span>
            </li>
          </ul>
          <div className="delivery-duration-chart">
            <div>
              <Chart options={AvgDeliveryOption} series={AvgDeliveryOption.series} type="line" height={300} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AvgDeliveryDuration;
