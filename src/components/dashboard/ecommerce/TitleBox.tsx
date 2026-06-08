import { Plus } from "react-feather";
import { Button, Card, CardBody, Col } from "reactstrap";

const TitleBox = () => {
  return (
    <Col xs="12">
      <Card>
        <CardBody className="main-title-box">
          <div className="common-space gap-2">
            <h6 className="f-light">The latest shopping trends and timeless essentials are waiting for you</h6>
            <div className="e-common-button">
              <Button color="primary" href="add_products" target="_blank">
                <Plus /> Add Product
              </Button>
              <Button color="primary" href="order_history" target="_blank">
                View Orders
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TitleBox;
