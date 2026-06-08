import { AdditionalOptionsNavData } from "@/data/ecommerce/Products";
import { ActiveCallbackProp } from "@/types/forms";
import React, { useCallback, useState } from "react";
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import Inventory from "./Inventory";
import Publish from "./Publish";
import SEOTags from "./SEOTags";
import Shipping from "./Shipping";
import Variations from "./Variations";

const AdditionalOptions: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const [steps, setSteps] = useState(1);
  const AdditionalActiveCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <div className="sidebar-body advance-options">
      <Nav className="nav-tabs border-tab mb-0">
        {AdditionalOptionsNavData.map((data) => (
          <NavItem key={data.id}>
            <NavLink
              className={`${steps === data.id ? "active" : ""}`}
              onClick={() => AdditionalActiveCallBack(data.id)}
            >
              {data.title}
            </NavLink>
          </NavItem>
        ))}
      </Nav>
      <TabContent className="custom-input" activeTab={steps}>
        <TabPane tabId={1}>
          <Inventory activeCallBack={activeCallBack} additionalActiveCallBack={AdditionalActiveCallBack} />
        </TabPane>
        <TabPane tabId={2}>
          <SEOTags additionalActiveCallBack={AdditionalActiveCallBack} />
        </TabPane>
        <TabPane tabId={3}>
          <Shipping additionalActiveCallBack={AdditionalActiveCallBack} />
        </TabPane>
        <TabPane tabId={4}>
          <Variations additionalActiveCallBack={AdditionalActiveCallBack} />
        </TabPane>
        <TabPane tabId={5}>
          <Publish additionalActiveCallBack={AdditionalActiveCallBack} />
        </TabPane>
      </TabContent>
    </div>
  );
};

export default AdditionalOptions;
