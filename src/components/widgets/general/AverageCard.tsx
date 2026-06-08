import { AverageCardList, RadialCommonOption } from "@/data/widgets/General";
import { AverageCardType } from "@/types/widgets";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const AverageCard = () => {
  return (
    <>
      {AverageCardList.map((widget: AverageCardType) => (
        <Col key={widget.id} xxl="3" sm="6" className="box-col-6">
          <Card className="radial-height">
            <CardBody className="radial-progress-card">
              <div>
                <h6 className="mb-0">{widget.title}</h6>
                <div className="sale-details">
                  <h5 className="font-primary mb-0">{widget.value}</h5>
                  <span className="f-12 f-light f-w-500">
                    <i data-feather={widget.changeIcon}></i>
                    {widget.change}
                  </span>
                </div>
                <p className="f-light">{widget.description}</p>
              </div>
              <div className="radial-chart-wrap">
                <Chart
                  options={RadialCommonOption(widget.chartData)}
                  series={RadialCommonOption(widget.chartData).series}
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

export default AverageCard;
