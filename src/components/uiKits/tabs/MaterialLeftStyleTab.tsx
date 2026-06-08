import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, LeftNavData, LeftTabData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const MaterialLeftStyleTab = () => {
  const [basicTab, setBasicTab] = useState("1");
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.MaterialLeftStyleTab}>
        <div className="tabs-responsive-side">
          <div className="material-wrapper">
            <div className="d-flex">
              <Nav className="flex-column nav-secondary nav-left border-tab">
                {LeftNavData.map((item, index) => (
                  <NavItem key={index}>
                    <NavLink
                      href={Href}
                      className={`${basicTab === `${index + 1}` ? "" : ""}`}
                      onClick={() => setBasicTab(`${index + 1}`)}
                    >
                      {item}
                    </NavLink>
                  </NavItem>
                ))}
              </Nav>
            </div>
            <div className="material-content">
              <TabContent activeTab={basicTab}>
                {LeftTabData &&
                  LeftTabData.map((item, index) => (
                    <TabPane tabId={item.id} key={index}>
                      {item.text}
                    </TabPane>
                  ))}
              </TabContent>
            </div>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default MaterialLeftStyleTab;
