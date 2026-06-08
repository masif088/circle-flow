import { CryptoPrices } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import React from "react";
import { Card, CardHeader, CardBody, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CryptocurrencyPrices = () => {
  return (
    <Col xl="6" lg="12">
      <Card>
        <CardHeader>
          <h5>Cryptocurrency Prices</h5>
        </CardHeader>
        <CardBody>
          <div className="chart-container crypto-chart">
            <Row>
              <Col xs="12">
                <div>
                  <Chart options={CryptoPrices} series={CryptoPrices.series} type="area" height={400} />
                </div>
              </Col>
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CryptocurrencyPrices;
