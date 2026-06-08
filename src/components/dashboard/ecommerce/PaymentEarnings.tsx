import React from "react";
import CommonDropdown from "./CommonDropdown";
import { PaymentGatewayList } from "@/data/dashboard/ECommerce";
import SvgIcon from "@/utils/SvgIcon";
import { Card, CardHeader, CardBody, Col } from "reactstrap";
import Link from "next/link";
import { Href } from "@/constants";

const PaymentEarnings = () => {
  return (
    <Col xxl="3" lg="4" md="5" className="box-col-4e ord-xl-vii box-ord-8">
      <Card>
        <CardHeader className="card-no-border pb-0">
          <div className="header-top">
            <h5>Payment Gateway Earnings</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="payment-gateway">
          {PaymentGatewayList.map((item) => (
            <div key={item.id} className="pay-box">
              <div className="common-flex align-items-center">
                <div className={`outer-line ${item.borderClass}`}>
                  <div className={`outer-svg-box ${item.bgClass}`}>
                    <SvgIcon iconId={item.icon} className={item.fillClass} />
                  </div>
                </div>
                <Link className="f-w-500" href={Href}>
                  {item.name}
                </Link>
              </div>
              <span className={`text-end txt-${item.status}`}>{item.amount}</span>
            </div>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};

export default PaymentEarnings;
