import { PaymentMethodData } from "@/data/ecommerce/Settings";
import { useCallback, useState } from "react";
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import Cod from "./Cod";
import CommonForm from "./CommonForm";
import Paypal from "./Paypal";

const PaymentMethod = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <div className="advance-options">
      <Nav className="border-tab nav-tabs">
        {PaymentMethodData.map((data) => (
          <NavItem key={data.id}>
            <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
              {data.title}
            </NavLink>
          </NavItem>
        ))}
      </Nav>
      <TabContent activeTab={steps}>
        <TabPane tabId={1}>
          <Paypal />
        </TabPane>
        <TabPane tabId={2}>
          <CommonForm />
        </TabPane>
        <TabPane tabId={3}>
          <CommonForm />
        </TabPane>
        <TabPane tabId={4}>
          <Cod />
        </TabPane>
        <TabPane tabId={5}>
          <CommonForm />
        </TabPane>
      </TabContent>
    </div>
  );
};

export default PaymentMethod;
