import { AnalyticsData } from "@/data/ecommerce/Settings";
import { useCallback, useState } from "react";
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import FacebookPixel from "./FacebookPixel";
import GoogleAnalytics from "./GoogleAnalytics";

const Analytics = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <div className="advance-options">
      <Nav className="border-tab nav-tabs">
        {AnalyticsData.map((data) => (
          <NavItem key={data.id}>
            <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
              {data.title}
            </NavLink>
          </NavItem>
        ))}
      </Nav>
      <TabContent activeTab={steps}>
        <TabPane tabId={1}>
          <FacebookPixel />
        </TabPane>
        <TabPane tabId={2}>
          <GoogleAnalytics />
        </TabPane>
      </TabContent>
    </div>
  );
};

export default Analytics;
