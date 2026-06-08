import { MonthlyHistoryOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const MonthlyHistory = () => {
  return (
    <Col md="12" className="box-col-12">
      <Card className="o-hidden">
        <CardHeader>
          <h5>Monthly History</h5>
        </CardHeader>
        <div className="bar-chart-widget">
          <CardBody className="bottom-content">
            <Row>
              <Col xs="12">
                <div>
                  <Chart
                    options={MonthlyHistoryOption}
                    series={MonthlyHistoryOption.series}
                    type="bar"
                    height={MonthlyHistoryOption.chart?.height || 380}
                  />
                </div>
              </Col>
            </Row>
          </CardBody>
        </div>
      </Card>
    </Col>
  );
};

export default MonthlyHistory;
