import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import CountUp from "react-countup";
import { TrendingDown, TrendingUp } from "react-feather";
import dynamic from "next/dynamic";
import { ExpensesList } from "@/data/dashboard/Projects";
import { Card, CardHeader, CardBody, Col, Row } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ExpensesCard = () => {
  return (
    <Col xl="4" md="5" className="ord-xl-3 box-ord-3 box-col-4">
      <Row className="main-expenses">
        {ExpensesList.map((expense) => (
          <Col key={expense.id} md="12" sm="6">
            <Card>
              <CardHeader className="card-no-border">
                <div className="header-top">
                  <h5>{expense.title}</h5>
                  <div className="card-header-right-icon">
                    <CommonDropdown />
                  </div>
                </div>
              </CardHeader>
              <CardBody>
                <Row>
                  <Col xxl="6" className="box-col-12">
                    <h6>
                      $
                      <span className="counter">
                        <CountUp end={expense.amount} />
                      </span>
                    </h6>
                    <span className={`font-${expense.trend === "up" ? "success" : "danger"}`}>
                      {expense.trend == "up" ? <TrendingUp className="me-1" /> : <TrendingDown className="me-1" />}
                      {expense.percentage}%
                    </span>
                  </Col>
                  <Col xxl="6" className="box-col-12">
                    <div className={`${expense.chartId}-wrapper`}>
                      <ReactApexChart
                        options={expense.chartOptions}
                        series={expense.chartOptions.series}
                        type={expense.chartOptions.chart?.type}
                        height={expense.chartOptions.chart?.height as number}
                      />
                    </div>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default ExpensesCard;
