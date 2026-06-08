import { FaqWidgetsData } from "@/data/FAQ";
import { Fragment } from "react/jsx-runtime";
import { Card, CardBody, Col } from "reactstrap";

const FaqWidgets = () => {
  return (
    <Fragment>
      {FaqWidgetsData.map((data) => (
        <Col xl="4" className={data.colClass} key={data.id}>
          <Card className="bg-primary">
            <CardBody>
              <div className="d-flex faq-widgets">
                <div className="flex-grow-1">
                  <h5>{data.title}</h5>
                  <p>{data.paragraph}</p>
                </div>
                {data.icon}
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Fragment>
  );
};
export default FaqWidgets;
