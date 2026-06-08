import React from "react";
import CommonDropdown from "../default/CommonDropdown";
import dynamic from "next/dynamic";
import { UpcomingOptions } from "@/data/dashboard/Onlinecourse";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const UpcomingCourses = () => {
  return (
    <Col xxl="3" xl="5" md="6" className="col-ed-5 box-col-5">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Upcoming Courses</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="upcoming-event-wrap">
            <div>
              <ReactApexChart options={UpcomingOptions} series={UpcomingOptions.series} type="rangeBar" height={305} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default UpcomingCourses;
