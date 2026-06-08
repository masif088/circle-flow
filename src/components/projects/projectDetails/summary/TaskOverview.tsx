import { TaskOverviewData } from "@/data/Projects";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
import CommonProjectHeader from "../common/CommonProjectHeader";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const TaskOverview = () => {
  return (
    <Col xxl="4" md="6" className="order-xxl-0 order-sm-1 box-col-6 box-ord-1 xl-50">
      <Card>
        <CommonProjectHeader title="Task Overview" subTitle="All 209 Task Completed" view="task" />
        <CardBody className="pt-0">
          <div className="task-overview">
            <ApexCharts options={TaskOverviewData} series={TaskOverviewData.series} type="area" height={370} />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TaskOverview;
