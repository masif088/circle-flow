import { Button, Card, CardBody, Col, Row, UncontrolledAccordion } from "reactstrap";
import Notifications from "./Notifications";
import Policies from "./Policies";
import ProductRatingReviews from "./ProductRatingReviews";
import SellerDetails from "./SellerDetails";
import SellerRatings from "./SellerRatings";
import { useState } from "react";

const RightSideBar = () => {
  const [open, setOpen] = useState(false)
   const toggle = () => {
    setOpen(!open);
  };

  return (
    <Col xl="3" className="ord-xxl-1 box-ord-1">
      <Row className="review-box">
        <Col xs="12">
          <div className="md-sidebar">
            <Button color="primary" className="md-sidebar-toggle" onClick={toggle}>
              seller profile
            </Button>
            <div className={`md-sidebar-aside job-left-aside custom-scrollbar ${open ? "open" : ""}`}>
              <div className="email-left-aside">
                <Card>
                  <CardBody>
                    <UncontrolledAccordion
                      defaultOpen={["1", "2", "3", "5"]}
                      toggle={() => ""}
                      stayOpen
                      className="seller-profile"
                    >
                      <SellerDetails />
                      <SellerRatings />
                      <Notifications />
                      <Policies />
                      <ProductRatingReviews />
                    </UncontrolledAccordion>
                  </CardBody>
                </Card>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Col>
  );
};

export default RightSideBar;
