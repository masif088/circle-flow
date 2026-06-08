import React from "react";
import CommonDropdown from "../default/CommonDropdown";
import CountUp from "react-countup";
import { Card, CardHeader, CardBody, Col } from "reactstrap";

const LeadSource = () => {
  return (
    <Col xxl="3" sm="6" className="order-xxl-0 order-sm-2 box-col-6 box-ord-2">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <div className="total-source">
              <h5 className="pb-1">Lead Source</h5>
              <h6>
                92%<span className="c-o-light f-14 ms-1">( Total lead source )</span>
              </h6>
            </div>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="main-lead-source">
            <div className="lead-source-1">
              <div className="source-txt">
                <span className="mb-1">Campaign</span>
                <h5>
                  <span className="counter">
                    <CountUp end={95} />
                  </span>
                  %
                </h5>
              </div>
              <div className="lead-source-2">
                <div className="source-txt">
                  <span>Email</span>
                  <h5>
                    <span className="counter">
                      <CountUp end={84} />
                    </span>
                    %
                  </h5>
                </div>
              </div>
              <div className="lead-source-3">
                <div className="source-txt">
                  <span>Referral</span>
                  <h5>
                    <span className="counter">
                      <CountUp end={70} />
                    </span>
                    %
                  </h5>
                </div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default LeadSource;
