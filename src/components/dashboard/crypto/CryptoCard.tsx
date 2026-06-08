import { ImagePath } from "@/constants";
import { RadialChartsList } from "@/data/dashboard/Crypto";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUp } from "react-feather";
import { Button, Card, CardBody, Col } from "reactstrap";
import { radialCommonOption } from "./CommonRadialChart";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CryptoCard = () => {
  return (
    <>
      <Col xl="12" sm="6">
        <Card className="crypto-main-card">
          <CardBody>
            <div className="deposit-wrap">
              <div>
                <h5>Cryptocurrency just got even better.</h5>
                <p>Digital asset built upon a dispersed network.</p>
                <Button color="white" className="f-w-500">
                  Deposit Now
                </Button>
              </div>
              <Image
                className="common-img-size"
                src={`${ImagePath}/dashboard-4/crypto.png`}
                alt="crypto"
                width={100}
                height={100}
                unoptimized
              />
            </div>
          </CardBody>
        </Card>
      </Col>
      {RadialChartsList.map((item) => (
        <Col xl="12" sm="6" key={item.id}>
          <Card className="widget-hover">
            <CardBody className="radial-progress-card">
              <div>
                <h6 className="mb-0">{item.title}</h6>
                <div className="sale-details">
                  <h5 className={`${item.valueClass} mb-0`}>{item.value}</h5>
                  <span className="f-12 f-light f-w-500">
                    <ArrowUp />
                    {item.percentage}
                  </span>
                </div>
                <p className="f-light">{item.description}</p>
              </div>
              <div className="radial-chart-wrap">
                <ReactApexChart
                  options={radialCommonOption(item.chart)}
                  series={item.chart.radialYseries}
                  type="radialBar"
                  height={150}
                />
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  );
};

export default CryptoCard;
