import { TrendingDown, TrendingUp } from "react-feather";
import { Col } from "reactstrap";

const HighlightsRating = () => {
  return (
    <Col xxl="3" sm="6" className="box-col-6">
      <div className="main-card-box bg-10-secondary h-100">
        <div className="p-20 common-space">
          <div>
            <h5>8.63</h5>
            <span className="c-o-light">Highlights Rating</span>
          </div>
          <div className="project-right-icon bg-10-secondary">
            <i className="fa fa-thumbs-up fa-fade txt-secondary"></i>
          </div>
        </div>
        <div className="highlight-content">
          <div className="common-space">
            <span className="f-w-500">Avg. Client Rate</span>
            <div>
              <TrendingUp className="txt-success" />
              <span className="f-w-500">7.8 / 10</span>
            </div>
          </div>
          <div className="common-space">
            <span className="f-w-500">Avg. Marketplace Rate</span>
            <div>
              <TrendingDown className="txt-danger" />
              <span className="f-w-500">6.8 / 10</span>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};
export default HighlightsRating;
