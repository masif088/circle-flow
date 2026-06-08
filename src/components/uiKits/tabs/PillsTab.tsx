import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, PillNavData, PillTabData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const PillsTab = () => {
  const [basicTab, setBasicTab] = useState("3");

  return (
    <Col sm="12" xxl="6">
      <CommonCardWrapper heading={CardHeaderData.PillsTab}>
        <Nav tabs className="nav-primary border-0" pills>
          {PillNavData.map((item, index) => (
            <NavItem key={index}>
              <NavLink
                href={Href}
                className={basicTab === `${index + 1}` ? "active" : ""}
                onClick={() => setBasicTab(`${index + 1}`)}
              >
                {item}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={basicTab}>
          {PillTabData &&
            PillTabData.map((item, index) => (
              <TabPane tabId={item.id} key={index}>
                {item.text}
              </TabPane>
            ))}
        </TabContent>
      </CommonCardWrapper>
    </Col>
  );
};
export default PillsTab;
