import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { BackgroundPillData, CardHeaderData, PillTabContentData } from "@/data/uiKits/Tabs";
import Image from "next/image";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";

const BackgroundPillTabs = () => {
  const [activeTab, setActiveTab] = useState("Tables");

  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.BackgroundPillTabs}>
        <div className="bg-navbar">
          <Nav tabs className="nav-primary">
            {BackgroundPillData.map((item, index) => (
              <NavItem key={index}>
                <NavLink
                  className={`${activeTab === item.title ? "active" : ""}`}
                  href={item.href}
                  onClick={() => setActiveTab(item.title)}
                >
                  {item.title}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
          <TabContent activeTab={activeTab}>
            {PillTabContentData.map((tabItem) => (
              <TabPane key={tabItem.tab} className={`${activeTab === tabItem.tab ? "active" : ""}`} role="tabpanel">
                <Row className="g-3 pt-3">
                  {tabItem.images.map((path, i) => (
                    <Col xs="4" key={i}>
                      <Image
                        className="img-navbar"
                        src={`${ImagePath}/${path}`}
                        alt={tabItem.alt}
                        width={100}
                        height={100}
                        unoptimized
                      />
                    </Col>
                  ))}
                </Row>
              </TabPane>
            ))}
          </TabContent>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default BackgroundPillTabs;
