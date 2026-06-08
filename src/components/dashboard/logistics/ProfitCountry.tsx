import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { Countries, ProfitCountryOption } from "@/data/dashboard/Logistics";
import dynamic from "next/dynamic";
import { Card, CardHeader, CardBody, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProfitCountry = () => {
  return (
    <Col xl="5" lg="6">
      <Card className="country-option">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Profit By Country</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <Row>
            <Col xxl="8" lg="12" sm="8" className="c-xl-60 box-col-12">
              <div className="profitable-country-chart">
                <div>
                  <Chart options={ProfitCountryOption} series={ProfitCountryOption.series} type="bar" height={372} />
                </div>
              </div>
            </Col>
            <Col xxl="4" lg="12" sm="4" className="c-xl-40 box-col-12">
              <ul>
                {Countries.map((country, index) => (
                  <li key={index}>
                    <span className={country.color}></span> {country.name}
                  </li>
                ))}
              </ul>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ProfitCountry;
