import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import dynamic from "next/dynamic";
import { SessionsList } from "@/data/dashboard/Analytics";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SessionsCountries = () => {
  return (
    <Col xl="4" sm="6" className="ord-md-vii box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Sessions by Countries</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="common-m-chart">
            <div id="country-chart">
              <Chart options={SessionsList} series={SessionsList.series} type="bar" height={275} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SessionsCountries;
