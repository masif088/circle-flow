import { ImagePath } from "@/constants";
import { ChartCardList, WidgetCommonOption } from "@/data/dashboard/Nft";
import dynamic from "next/dynamic";
import Image from "next/image";
import { TrendingUp } from "react-feather";
import { Button, Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ChartCard = () => {
  return (
    <Col xxl="3" xl="4" className="box-col-12">
      <Row>
        {ChartCardList.map((item, index) => (
          <Col key={index} xl="12" md="6" className="box-col-6">
            <Card className="widget-hover">
              <CardBody className="radial-progress-card">
                <div>
                  <h6 className="mb-0">{item.title}</h6>
                  <div className="sale-details mb-1">
                    <h5 className={`${item.valueClass} mb-0`}>{item.value}</h5>
                    <span className="f-12 f-light f-w-500">
                      <TrendingUp className="font-success me-1" />
                      {item.percentage}
                    </span>
                  </div>
                  <p className="f-light">{item.usd}</p>
                </div>
                <div className="artist-chart-wrap">
                  <ReactApexChart
                    options={WidgetCommonOption(item.chartConfig)}
                    series={[{ data: item.chartConfig.widgetYseries }]}
                    type="line"
                    height={110}
                    width={180}
                  />
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
        <Col xl="12" md="6" className="box-col-6">
          <Card className="mobile-app-card upgrade-plan widget-hover">
            <CardHeader className="card-no-border pb-0">
              <h5 className="mb-1">Upgrade Your Plan</h5>
              <p className="f-light mb-2">Make changes to your schedule for a particular experience</p>
              <Button color="primary" className="purchase-btn btn-hover-effect f-w-500" href="pricing">
                Upgrade Now
              </Button>
            </CardHeader>
            <CardBody className="p-0 text-end">
              <Image src={`${ImagePath}/dashboard-6/1.gif`} alt="NFT" width={100} height={100} unoptimized />
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Col>
  );
};

export default ChartCard;
