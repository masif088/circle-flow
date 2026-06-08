import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { ReferralsList } from "@/data/dashboard/Analytics";
import SvgIcon from "@/utils/SvgIcon";
import { Card, CardHeader, CardBody, Col, Table, Button } from "reactstrap";

const ReferralsbyVisits = () => {
  return (
    <Col xxl="3" xl="4" md="6" className="ord-md-ii box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Referrals by Visits</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="px-0 pt-0 treading-product">
          <div className="recent-table custom-scrollbar referral-visit">
            <Table responsive>
              <thead>
                <tr>
                  <th>Social Network</th>
                  <th>Conversion Rate</th>
                  <th>Visits</th>
                </tr>
              </thead>
              <tbody>
                {ReferralsList.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <div className="referral-wrapper">
                        <div>
                          <div className={item.wrapperClass}>
                            <div className="social-wrapper">
                              <SvgIcon className="stroke-icon" iconId={item.svgId} />
                            </div>
                          </div>
                          <span className="f-w-500">{item.name}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <Button color={`light-${item.btnClass}`} className={`f-w-500 ${item.btnClass} ${item.txtClass}`}>
                        {item.percent}
                      </Button>
                    </td>
                    <td className="f-w-500">{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ReferralsbyVisits;
