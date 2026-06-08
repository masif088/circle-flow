import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ArrowData, ArrowTabData, CardHeaderData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const ArrowTabs = () => {
  const [basicTab, setBasicTab] = useState("1");

  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.ArrowTabs}>
        <div className="bg-navbar arrow-tabs">
          <Nav tabs className="nav-primary mb-3">
            {ArrowData.map((item, index) => (
              <NavItem key={index}>
                <NavLink
                  className={`${basicTab === `${index + 1}` ? "active" : ""}`}
                  href={item.href}
                  onClick={() => setBasicTab(`${index + 1}`)}
                >
                  {item.title}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
          <TabContent activeTab={basicTab}>
            {ArrowTabData &&
              ArrowTabData.map((item, index) => (
                <TabPane className={`${basicTab === item.id ? "show" : ""}`} tabId={item.id} key={index}>
                  {item.text}
                </TabPane>
              ))}
          </TabContent>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ArrowTabs;
