import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { BorderData, BorderNavData, CardHeaderData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const BorderTabs = () => {
  const [basicTab, setBasicTab] = useState("2");

  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.BorderTabs} bodyClass="bottom-border-tab">
        <Nav tabs className="border-tab nav-primary mb-0">
          {BorderNavData.map((item, index) => (
            <NavItem key={index}>
              <NavLink
                href={Href}
                className={`nav-border txt-primary nav-primary ${basicTab === `${index + 1}` ? "active" : ""}`}
                onClick={() => setBasicTab(`${index + 1}`)}
              >
                <i className={`icofont ${item.icon}`} />
                {item.title}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={basicTab}>
          {BorderData &&
            BorderData.map((item, index) => (
              <TabPane tabId={item.id} key={index}>
                {item.text}
              </TabPane>
            ))}
        </TabContent>
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderTabs;
