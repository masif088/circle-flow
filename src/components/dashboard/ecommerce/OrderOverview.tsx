import React from "react";
import CommonDropdown from "./CommonDropdown";
import { BalanceCards, OptionsOrder, OptionsOrder2 } from "@/data/dashboard/ECommerce";
import SvgIcon from "@/utils/SvgIcon";
import { Col, Row, Card, CardHeader, CardBody } from "reactstrap";
import dynamic from "next/dynamic";
import CountUp from "react-countup";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const OrderOverview = () => {
  return (
    <Col xxl="7" lg="8" md="7" className="box-col-8 ord-xl-vii box-ord-7">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Order Overview</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <Row className="m-0 overall-card overview-card">
            <Col xl="9" md="8" sm="8" className="p-0 box-col-8 w-md-100">
              <div className="chart-right">
                <Row>
                  <Col xl="12">
                    <CardBody className="p-0">
                      <ul className="balance-data">
                        <li>
                          <span className="circle bg-secondary"></span>
                          <span className="f-light ms-1">Refunds</span>
                        </li>
                        <li>
                          <span className="circle bg-primary"> </span>
                          <span className="f-light ms-1">Earning</span>
                        </li>
                        <li>
                          <span className="circle bg-success"> </span>
                          <span className="f-light ms-1">Order</span>
                        </li>
                      </ul>
                      <div className="current-sale-container order-container">
                        <div className="overview-wrapper">
                          <Chart options={OptionsOrder} series={OptionsOrder.series} type="line" height={340} />
                        </div>
                        <div className="back-bar-container">
                          <div>
                            <Chart options={OptionsOrder2} series={OptionsOrder2.series} type="bar" height={180} />
                          </div>
                        </div>
                      </div>
                    </CardBody>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col xl="3" md="4" sm="4" className="p-0 box-col-4e ds-md-none">
              <Row className="g-sm-3 g-2">
                {BalanceCards.map((card) => (
                  <Col md="12" key={card.id}>
                    <div className="light-card balance-card widget-hover">
                      <div className="svg-box">
                        <SvgIcon iconId={card.icon} className="svg-fill" />
                      </div>
                      <div>
                        <span className="f-light">{card.label}</span>
                        <h6 className="mt-1 mb-0">
                          {card.prefix && card.prefix}
                          <span className="counter">
                            <CountUp end={card.value} />
                          </span>
                        </h6>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderOverview;
