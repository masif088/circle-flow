import { Card, CardBody, Col } from "reactstrap";
import NotificationOne from "./NotificationOne";
import NotificationTwo from "./NotificationTwo";
import NotificationThree from "./NotificationThree";
import NotificationFour from "./NotificationFour";
import NotificationFive from "./NotificationFive";

const TimeLine = () => {
  return (
    <Col xs="12">
      <Card className="project-timeline">
        <CardBody className="notification">
          <ul>
            <NotificationOne />
            <NotificationTwo />
            <NotificationThree />
            <NotificationFour />
            <NotificationFive />
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TimeLine;
