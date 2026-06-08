import { TimelineData } from "@/data/dashboard/Default";
import { Button, Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "./CommonDropdown";

const ManageAppointments = () => {
  return (
    <Col xxl="4" lg="6" className="ord-xl-10 ord-md-8 box-ord-7 box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Manage Appointments</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="appointments-wrapper">
            <li className="d-flex align-items-start">
              <span>12:30</span>
              <div className="bg-lighter-primary"></div>
              <div className="main-box">
                <div className="mb-2">
                  <span>Participating Meeting</span>
                  <span className="c-o-light">There are many variations of passages available</span>
                  <span className="txt-primary">2:00 PM - 4:30 PM</span>
                </div>
                <div>
                  <Button color="primary">General</Button>
                </div>
              </div>
            </li>
            {TimelineData.map((item, index) => (
              <li key={index} className="d-flex align-items-start">
                <span>{item.time}</span>
                <div className={item.colorClass}></div>
                <div className="main-box">
                  <div>
                    <span>{item.title}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ManageAppointments;
