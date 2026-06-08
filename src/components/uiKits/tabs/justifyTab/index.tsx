import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, JustifyNavData } from "@/data/uiKits/Tabs";
import { useState } from "react";
import { CardBody, CardHeader, Col, Nav, NavItem, NavLink } from "reactstrap";
import JustifyTabContent from "./JustifyTabContent";

const JustifyTab = () => {
  const [basicTab, setBasicTab] = useState("2");
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.JustifyTab}>
        <CardHeader className="d-flex justify-content-between align-items-center flex-wrap gap-2 pb-2 p-0 border-bottom">
          <p>CUBA Profiles For New Employees:</p>
          <Nav className="border-0 nav-primary" color="primary" pills>
            {JustifyNavData.map((item, index) => (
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
        </CardHeader>
        <CardBody className="px-0 pb-0">
          <JustifyTabContent tabId={basicTab} />
        </CardBody>
      </CommonCardWrapper>
    </Col>
  );
};
export default JustifyTab;
