import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, VerticalNavData, VerticalTabData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Badge, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";

const VerticalTab = () => {
  const [basicTab, setBasicTab] = useState("2");
  return (
    <Col sm="12" xxl="6">
      <CommonCardWrapper heading={CardHeaderData.VerticalTab} bodyClass="main-vertical-tab">
        <Row>
          <Col md="4" xs="12">
            <Nav className="flex-column nav-secondary" pills>
              {VerticalNavData.map((item, index) => (
                <NavItem key={index}>
                  <NavLink
                    href={Href}
                    className={`${basicTab === `${index + 1}` ? "active" : ""}`}
                    onClick={() => setBasicTab(`${index + 1}`)}
                  >
                    {item.text}
                    {item.number && (
                      <Badge color="light" className="txt-dark p-1 px-2">
                        3
                      </Badge>
                    )}
                  </NavLink>
                </NavItem>
              ))}
            </Nav>
          </Col>
          <Col md="8" xs="12">
            <TabContent activeTab={basicTab}>
              {VerticalTabData &&
                VerticalTabData.map((item, index) => (
                  <TabPane tabId={item.id} key={index}>
                    {item.text}
                  </TabPane>
                ))}
            </TabContent>
          </Col>
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default VerticalTab;
