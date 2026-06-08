import { Widgets } from "@/data/dashboard/Crypto";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import { TrendingUp } from "react-feather";
import { Card, CardBody, Col } from "reactstrap";
import { WidgetCommonOption } from "./WidgetCommonOption";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CurrencyWidgets = () => {
  return (
    <>
      {Widgets.map((item) => (
        <Col sm="4" key={item.id}>
          <div className={`currency-widget ${item.colorClass}`}>
            <div className="d-flex">
              <div className="currency-icon-widget">
                <SvgIcon iconId={item.icon} />
              </div>
              <div>
                <h6>
                  {item.title} <span className="f-light">{item.subtitle}</span>
                </h6>
              </div>
            </div>
            <Card>
              <CardBody className="d-flex">
                <div className="currency-chart-wrap">
                  <ReactApexChart
                    options={WidgetCommonOption(item.chartData)}
                    series={WidgetCommonOption(item.chartData).series}
                    type="line"
                    height={120}
                    width={120}
                  />
                </div>
                <div className={`bg-light-${item.colorClass} text-center`}>
                  <h5 className="mb-0">{item.value}</h5>
                  <span className={`f-12 f-w-500 ${item.percentClass}`}>
                    <TrendingUp className="me-1" />
                    {item.percent}
                  </span>
                </div>
              </CardBody>
            </Card>
          </div>
        </Col>
      ))}
    </>
  );
};

export default CurrencyWidgets;
