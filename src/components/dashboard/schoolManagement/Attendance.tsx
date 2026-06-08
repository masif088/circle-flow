import { AttendanceOption } from "@/data/dashboard/SchoolManagement";
import dynamic from "next/dynamic";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Attendance = () => {
  return (
    <Col xl="4" sm="7" className="order-xl-0 order-sm-2">
      <Card className="sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Attendance</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 attendance-data">
          <ul className="balance-data">
            <li>
              <span className="circle bg-primary"></span>
              <span className="c-light ms-1">Present</span>
            </li>
            <li>
              <span className="circle bg-success"></span>
              <span className="c-light ms-1">Absent</span>
            </li>
          </ul>
          <div className="attendance-student-data">
            <div>
              <Chart options={AttendanceOption} series={AttendanceOption.series} type="bar" height={340} />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Attendance;
