import { TurnoverOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Turnover = () => {
  return (
    <Col xl="5" lg="12">
      <Card>
        <CardHeader>
          <h5>Turn over</h5>
        </CardHeader>
        <CardBody>
          <div className="chart-container">
            <Row>
              <Col xs="12">
                <div>
                  <Chart options={TurnoverOption} series={TurnoverOption.series} type="area" height={300} />
                </div>
              </Col>
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Turnover;
