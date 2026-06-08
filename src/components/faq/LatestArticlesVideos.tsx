import { LatestArticlesVideosTitle } from "@/constants";
import { LatestArticlesVideosProps } from "@/types/commonType";
import { Card, CardBody, Col, Row } from "reactstrap";

const LatestArticlesVideos: React.FC<LatestArticlesVideosProps> = ({ titleClass, rowClass, divClass, data }) => {
  return (
    <Col lg="12">
      <div className="header-faq">
        <h5 className={`${titleClass}`}>{LatestArticlesVideosTitle}</h5>
      </div>
      <Row className={rowClass}>
        {data.map((data) => (
          <Col xl="4" className={data.id !== 3 ? "col-md-6" : ""} key={data.id}>
            <Row>
              {data.child.map((item) => (
                <Col key={item.id} className={item.colClass}>
                  <Card>
                    <CardBody>
                      <div className={`d-flex ${divClass}`}>
                        {item.icon}
                        <div className="flex-grow-1">
                          <h6 className="pb-2">{item.title}</h6>
                          <p className="c-light">{item.text}</p>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        ))}
      </Row>
    </Col>
  );
};
export default LatestArticlesVideos;
