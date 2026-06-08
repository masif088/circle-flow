import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AnimatedData, AnimatedTabContentData, CardHeaderData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const AnimatedTabs = () => {
  const [basicTab, setBasicTab] = useState("1");

  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.AnimatedTabs} bodyClass="horizontal-icons-tab">
        <Nav tabs className="border-tab mb-0">
          {AnimatedData.map((item, index) => (
            <NavItem key={index}>
              <NavLink
                className={`tab-info ${basicTab === `${index + 1}` ? "active" : ""}`}
                href={item.href}
                onClick={() => setBasicTab(`${index + 1}`)}
              >
                <i className={`icofont ${item.icon}`}></i>
                <span>{item.title}</span>
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={basicTab}>
          {AnimatedTabContentData.map((item, index) => (
            <TabPane key={index} className={`${basicTab === item.id ? "show" : ""}`} tabId={item.id}>
              {item.content}
            </TabPane>
          ))}
        </TabContent>
      </CommonCardWrapper>
    </Col>
  );
};
export default AnimatedTabs;
