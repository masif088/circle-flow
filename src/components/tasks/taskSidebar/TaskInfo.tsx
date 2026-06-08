import { Col, Row } from "reactstrap";

const TaskInfo = () => {
  return (
    <Row className="task-stats gap-3">
      <Col xs="12">
        <div className="common-align justify-content-start">
          <div className="bg-primary">
            <i className="fa fa-list-check"></i>
          </div>
          <div>
            <span className="c-o-light">Today&apos;s Tasks</span>
            <h4>20</h4>
          </div>
        </div>
      </Col>
      <Col xs="12">
        <div className="common-align justify-content-start">
          <div className="bg-primary">
            <i className="fa fa-hourglass-half"></i>
          </div>
          <div>
            <span className="c-o-light">Incomplete Tasks</span>
            <h4>45</h4>
          </div>
        </div>
      </Col>
      <Col xs="12">
        <div className="common-align justify-content-start">
          <div className="bg-primary">
            <i className="fa fa-clock"></i>
          </div>
          <div>
            <span className="c-o-light">Today&apos;s Focus Time</span>
            <h4>8:45</h4>
          </div>
        </div>
      </Col>
    </Row>
  );
};

export default TaskInfo;
