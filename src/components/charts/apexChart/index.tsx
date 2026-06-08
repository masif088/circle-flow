import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ApexCommonChartProps } from "@/types/charts";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ApexCommonChart: React.FC<ApexCommonChartProps> = ({ title, data, colClass, height, id }) => {
  return (
    <Col sm="12" className={colClass ? colClass : "col-xl-6 box-col-6"}>
      <Card>
        <CommonCardHeader title={title} />
        <CardBody>
          <ReactApexChart options={data} series={data?.series} type={data?.chart?.type as any} height={height ? height : 350} id={id ? id : ''} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default ApexCommonChart;
