import { ImagePath } from "@/constants";
import { IntScheduledList } from "@/data/dashboard/Hr";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";

const InterviewsScheduled = () => {
  return (
    <Col xxl="12" md="6" className="box-col-6">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Interviews Scheduled</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="interviewer-users pt-0">
          <ul>
            {IntScheduledList.map((activity) => (
              <li key={activity.id}>
                <div className="common-flex">
                  <Image
                    className="img-fluid"
                    src={`${ImagePath}/${activity.image}`}
                    alt={activity.name}
                    width={45}
                    height={40}
                    unoptimized
                  />
                  <div>
                    <h6>{activity.name}</h6>
                    <span>{activity.role}</span>
                  </div>
                </div>
                <span>{activity.date}</span>
                <i className="fa fa-angle-right c-o-light"></i>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default InterviewsScheduled;
