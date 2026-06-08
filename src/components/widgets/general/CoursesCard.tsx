import { CommonSquares, CoursesCardList } from "@/data/widgets/General";
import SvgIcon from "@/utils/SvgIcon";
import CountUp from "react-countup";
import { Button, Card, CardBody, Col, Row } from "reactstrap";

const CoursesCard = () => {
  return (
    <Col xxl="3" xl="4" xs="12" className="box-col-4">
      <Row>
        {CoursesCardList.map((widget) => (
          <Col key={widget.id} xl="12" sm="6" className="box-col-12">
            <Card className="course-box widget-course">
              <CardBody>
                <div className="course-widget">
                  <div className={`course-icon ${widget.iconClass || ""}`}>
                    <SvgIcon iconId={widget.icon} className="fill-icon" />
                  </div>
                  <div>
                    <h4 className="mb-0">
                      <span className="counter">
                        <CountUp end={widget.value} />
                      </span>
                      +
                    </h4>
                    <span className="f-light">{widget.title}</span>
                    <Button color="light" className="f-light" href="/courses/course_list_view">
                      View course
                      <span className="ms-2">
                        <SvgIcon iconId="arrowright" className="fill-icon f-light" />
                      </span>
                    </Button>
                  </div>
                </div>
              </CardBody>
              <ul className="square-group">
                {CommonSquares.map((squareClass, index) => (
                  <li key={index} className={`${squareClass}`}></li>
                ))}
              </ul>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};

export default CoursesCard;
