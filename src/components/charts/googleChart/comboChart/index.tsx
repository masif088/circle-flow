import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ComboChartTitle } from "@/constants";
import { ComboChartData, ComboChartOption } from "@/data/charts/GoogleChart";
import Chart from "react-google-charts";
import { Card, CardBody, Col } from "reactstrap";

const ComboChart = () => {
  return (
    <Col sm="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={ComboChartTitle} />
        <CardBody className="chart-block">
          <div className="chart-overflow">
            <Chart
              width={"100%"}
              height={500}
              chartType={"ComboChart"}
              loader={<div>{"Loading Chart"}</div>}
              data={ComboChartData}
              options={ComboChartOption}
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ComboChart;
