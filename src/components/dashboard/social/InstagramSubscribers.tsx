import { OptionsSubscriber } from "@/data/dashboard/Social";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const InstagramSubscribers = () => {
  return (
    <Col xxl="6" xl="4" className="od-xl-4 box-col-4">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">
              Instagram Subscribers<span className="f-14 f-w-500 ms-1 f-light">(75% activity growth)</span>
            </h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="subscriber-chart-container">
            <div>
              <ReactApexChart options={OptionsSubscriber} series={OptionsSubscriber.series} type="line" height={220} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default InstagramSubscribers;
