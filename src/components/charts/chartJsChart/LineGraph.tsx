import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { LineGraphTitle } from "@/constants";
import { LineGraphData, LineGraphOptions } from "@/data/charts/ChartJsChart";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const Line = dynamic(() => import("react-chartjs-2").then((mod) => mod.Line), { ssr: false });

const LineGraph = () => {
  return (
    <Col xl="6" md="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={LineGraphTitle} />
        <CardBody className="chart-block">
          <Line data={LineGraphData} options={LineGraphOptions} width={778} height={400} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default LineGraph;
