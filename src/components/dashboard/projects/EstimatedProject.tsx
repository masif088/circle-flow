import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import dynamic from "next/dynamic";
import { EstimatedProjectOption } from "@/data/dashboard/Projects";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const EstimatedProject = () => {
  return (
    <Col xxl="5" md="6" className="ord-xl-5 box-ord-5 box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Estimated vs. Actual Hours by Project</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="estimated-project">
            <div>
              <ReactApexChart
                options={EstimatedProjectOption}
                series={EstimatedProjectOption.series}
                type="bar"
                height={385}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default EstimatedProject;
