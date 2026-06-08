import { Col } from "reactstrap";

const TotalProjects = () => {
  return (
    <Col xxl="3" sm="6" className="box-col-6">
      <div className="main-card-box bg-10-warning h-100">
        <div className="p-20 common-space">
          <div>
            <h5>153</h5>
            <span className="c-o-light">Total Projects</span>
          </div>
          <div className="project-right-icon bg-10-warning">
            <i className="fa fa-file fa-fade txt-warning"></i>
          </div>
        </div>
        <div className="project-list-card">
          <div className="common-space">
            <span className="f-w-500">Pending</span>
            <span>27</span>
          </div>
          <div className="common-space">
            <span className="f-w-500">Progress</span>
            <span>48</span>
          </div>
          <div className="common-space">
            <span className="f-w-500">Completed</span>
            <span>78</span>
          </div>
        </div>
      </div>
    </Col>
  );
};
export default TotalProjects;
