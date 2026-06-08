import { YearlyExpensesOptions } from "@/data/Projects";
import dynamic from "next/dynamic";
import { ArrowUp } from "react-feather";
import { Card, CardBody, Col } from "reactstrap";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const YearlyExpenses = () => {
  return (
    <Col md="4">
      <Card className="widget-2 budget-card">
        <CardBody className="common-space">
          <div>
            <span className="pb-2 c-o-light">Yearly Expenses</span>
            <h6>$32,458.00</h6>
            <span className="f-14 txt-success f-w-500 txt-danger">
              <ArrowUp className="me-1" />
              -1.4%
            </span>
          </div>
          <div className="expense-chart-wrap">
            <ApexCharts
              options={YearlyExpensesOptions}
              series={YearlyExpensesOptions.series}
              type="area"
              height={YearlyExpensesOptions.chart?.height}
              width="100%"
            />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default YearlyExpenses;
