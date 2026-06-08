import { ImagePath } from "@/constants";
import { SocialCardList } from "@/data/dashboard/Social";
import dynamic from "next/dynamic";
import Image from "next/image";
import CountUp from "react-countup";
import { Card, CardBody, Col, Row } from "reactstrap";
import { RadialCommonOption } from "./RadialCommonOption";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SocialCard = () => {
  return (
    <Col xs="12" className="od-xl-1">
      <Row>
        {SocialCardList.map((item) => (
          <Col className="box-col-4 s-xxl-3" key={item.id}>
            <Card className="social-widget widget-hover">
              <CardBody>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <div className="social-icons">
                      <Image
                        src={`${ImagePath}/${item.icon}`}
                        alt={`${item.name} icon`}
                        width={30}
                        height={30}
                        unoptimized
                      />
                    </div>
                    <span>{item.name}</span>
                  </div>
                  <span className={`font-${item.percentageType} f-12 d-xxl-block`}>{item.percentage}</span>
                </div>
                <div className="social-content">
                  <div>
                    <h5 className="mb-1 counter">
                      <CountUp end={item.value} />
                    </h5>
                    <span className="f-light">{item.label}</span>
                  </div>
                  <div className="social-chart">
                    <ReactApexChart
                      options={RadialCommonOption(item.radial)}
                      series={item.radial.radialYseries}
                      type="radialBar"
                      height={100}
                    />
                  </div>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default SocialCard;
