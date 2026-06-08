import { Href } from "@/constants";
import { ClothsDetailsData } from "@/data/ecommerce/Products";
import { useState } from "react";
import { Card, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";
import AdditionalInfo from "./AdditionalInfo";
import Description from "./Description";
import WriteReview from "./WriteReview";

const ClothsDetails = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <Card>
      <Row className="product-page-main">
        <Col sm="12">
          <Nav color="primary" tabs className="border-tab nav-primary mb-0">
            {ClothsDetailsData.map((data, index) => (
              <NavItem key={index}>
                <NavLink
                  href={Href}
                  className={activeTab === index + 1 ? "active" : ""}
                  onClick={() => setActiveTab(index + 1)}
                >
                  {data}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
          <TabContent activeTab={activeTab}>
            <TabPane tabId={1}>
              <Description />
            </TabPane>
            <TabPane tabId={2}>
              <AdditionalInfo />
            </TabPane>
            <TabPane tabId={3}>
              <WriteReview />
            </TabPane>
          </TabContent>
        </Col>
      </Row>
    </Card>
  );
};

export default ClothsDetails;
