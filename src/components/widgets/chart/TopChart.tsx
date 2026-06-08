import { ChartWidgets } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const TopChart = () => {
  return (
    <Row>
      {ChartWidgets.map((widget, index) => (
        <Col key={index} xl="4" md="12" className="box-col-12">
          <Card className="o-hidden">
            <div className="chart-widget-top">
              <Row className="pb-0 m-0 card-body">
                  <Col xl="9" lg="8" xs="9" className="p-0">
                    <h6 className="mb-2">{widget.title}</h6>
                    <h4>{widget.value}</h4>
                    <span>{widget.comparisonText}</span>
                  </Col>
                  <Col xl="3" lg="4" xs="3" className="text-end p-0">
                    <h6 className={widget.comparisonClass}>{widget.comparisonValue}</h6>
                  </Col>
              </Row>
              <div>
                <Chart options={widget.options} series={widget.options.series} type={widget.options.chart?.type || "area"} height={230} id={`chart-widget${index + 1}`} />
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default TopChart;
