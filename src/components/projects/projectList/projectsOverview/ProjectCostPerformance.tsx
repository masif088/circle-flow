import { ProjectCostPerformanceData } from "@/data/Projects";
import dynamic from "next/dynamic";
import { Col } from "reactstrap";
const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProjectCostPerformance = () => {
  return (
    <Col xxl="3" sm="6" className="box-col-6">
      <div className="main-card-box bg-10-primary h-100">
        <div className="p-20 main-cost-performance">
          <h5>Project Cost Performance</h5>
          <div className="common-space p-t-10">
            <div>
              <div className="cost-performance-wrapper">
                <div id="cost-performance">
                  <ApexChart
                    options={ProjectCostPerformanceData}
                    series={ProjectCostPerformanceData.series}
                    type="donut"
                    height={250}
                  />
                </div>
              </div>
            </div>
            <div className="cost-right-data">
              <ul>
                <li>
                  <h6>$45.764</h6>
                  <span>Total Budget</span>
                </li>
                <li>
                  <h6>$85.490</h6>
                  <span>Actual Cost</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};
export default ProjectCostPerformance;
