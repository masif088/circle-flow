import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import dynamic from "next/dynamic";
import { LearningOverviewOption } from "@/data/dashboard/Onlinecourse";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const LearningOverview = () => {
  return (
    <Col xxl="5" xl="7" className="col-ed-7 box-col-7">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">
              Learning Overview<span className="f-14 f-w-500 ms-1 f-light">(75% activity growth)</span>
            </h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
          <CardBody className="p-0 pt-3">
            <div className="learning-wrap">
              <div id="learning-chart">
                <ReactApexChart
                  options={LearningOverviewOption}
                  series={LearningOverviewOption.series}
                  type="line"
                  height={310}
                />
              </div>
            </div>
          </CardBody>
        </CardHeader>
      </Card>
    </Col>
  );
};

export default LearningOverview;
