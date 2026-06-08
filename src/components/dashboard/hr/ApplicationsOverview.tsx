import React from "react";
import CommonDropdown from "../default/CommonDropdown";
import dynamic from "next/dynamic";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
import { AppOverviewOption } from "@/data/dashboard/Hr";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ApplicationsOverview = () => {
  return (
    <Col md="6" className="box-col-6">
      <Card className="sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Applications Overview</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 analytics-data application-overview">
          <ul className="balance-data">
            <li>
              <span className="circle bg-primary"></span>
              <span className="c-light ms-1">Applications</span>
            </li>
            <li>
              <span className="circle bg-warning"> </span>
              <span className="c-light ms-1">Hired</span>
            </li>
          </ul>
          <div className="app-overview-wrapper">
            <div>
              <Chart options={AppOverviewOption} series={AppOverviewOption.series} type="rangeArea" height={170} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ApplicationsOverview;
