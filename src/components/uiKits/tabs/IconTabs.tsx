import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, TabIconData, TabIconNavData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const IconTabs = () => {
  const [basicTab, setBasicTab] = useState("1");
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.IconTabs}>
        <Nav tabs className="simple-wrapper">
          {TabIconNavData.map((item, index) => (
            <NavItem key={index}>
              <NavLink
                href={Href}
                className={`txt-secondary ${basicTab === `${index + 1}` ? "active" : ""}`}
                onClick={() => setBasicTab(`${index + 1}`)}
              >
                <i className={`icofont ${item.icon}`} />
                {item.title}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <TabContent activeTab={basicTab}>
          {TabIconData &&
            TabIconData.map((item, index) => (
              <TabPane tabId={item.id} key={index}>
                {item.text}
              </TabPane>
            ))}
        </TabContent>
      </CommonCardWrapper>
    </Col>
  );
};
export default IconTabs;
