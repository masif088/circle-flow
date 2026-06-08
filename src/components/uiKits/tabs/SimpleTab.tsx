import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, SimpleNavData, SimpleTabData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const SimpleTab = () => {
  const [basicTab, setBasicTab] = useState("2");
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.SimpleTab}>
        <Nav tabs className="simple-wrapper">
          {SimpleNavData.map((item, index) => (
            <NavItem key={index}>
              <NavLink
                href={Href}
                className={`txt-primary ${basicTab === `${index + 1}` ? "active" : ""}`}
                onClick={() => setBasicTab(`${index + 1}`)}
              >
                {item}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={basicTab}>
          {SimpleTabData &&
            SimpleTabData.map((item, index) => (
              <TabPane tabId={item.id} key={index}>
                {item.text}
              </TabPane>
            ))}
        </TabContent>
      </CommonCardWrapper>
    </Col>
  );
};
export default SimpleTab;
