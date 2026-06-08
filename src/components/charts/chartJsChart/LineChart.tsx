import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { LineChartTitle } from "@/constants";
import { LineChartData, LineChartOption } from "@/data/charts/ChartJsChart";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const Line = dynamic(() => import("react-chartjs-2").then((mod) => mod.Line), { ssr: false });

const LineChart = () => {
  return (
    <Col xl="6" md="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={LineChartTitle} />
        <CardBody className="chart-block">
          <Line data={LineChartData} options={LineChartOption} width={778} height={450} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default LineChart;
