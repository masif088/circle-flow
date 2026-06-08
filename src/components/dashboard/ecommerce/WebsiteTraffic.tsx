import React from "react";
import CommonDropdown from "./CommonDropdown";
import { WebsiteTrafficOption } from "@/data/dashboard/ECommerce";
import dynamic from "next/dynamic";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
import SvgIcon from "@/utils/SvgIcon";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const WebsiteTraffic = () => {
  return (
    <Col xxl="4" xl="4" md="6" className="box-col-4 ord-xl-v box-ord-5">
      <Card className="visitor-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">
              Website Traffic
              <span className="f-14 font-primary f-w-500 ms-1">
                <SvgIcon iconId="user-visitor" className="svg-fill me-1" />
                (+2.8)
              </span>
            </h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="visitors-container">
            <div>
              <Chart options={WebsiteTrafficOption} series={WebsiteTrafficOption.series} type="bar" height={270} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default WebsiteTraffic;
