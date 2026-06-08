import { AllTransactions, BuyTransactions, SellTransactions } from "@/data/dashboard/Crypto";
import { useState } from "react";
import { Card, CardBody, CardHeader, Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import CommonTable from "./CommonTable";

const Transactions = () => {
  const [activeTab, setActiveTab] = useState("1");
  return (
    <Col sm="12">
      <Card className="transaction-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Transactions</h5>
            <Nav className="nav-tabs custom-tab">
              <NavItem>
                <NavLink className={`${activeTab === "1" ? "active" : ""}`} onClick={() => setActiveTab("1")}>
                  All
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink className={`${activeTab === "2" ? "active" : ""}`} onClick={() => setActiveTab("2")}>
                  Buy
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink className={`${activeTab === "3" ? "active" : ""}`} onClick={() => setActiveTab("3")}>
                  Sell
                </NavLink>
              </NavItem>
            </Nav>
          </div>
        </CardHeader>
        <CardBody className="pt-0 px-0">
          <TabContent activeTab={activeTab}>
            <TabPane tabId="1">
              <CommonTable data={AllTransactions} />
            </TabPane>
            <TabPane tabId="2">
              <CommonTable data={BuyTransactions} />
            </TabPane>
            <TabPane tabId="3">
              <CommonTable data={SellTransactions} />
            </TabPane>
          </TabContent>
        </CardBody>
      </Card>
    </Col>
  );
};

export default Transactions;
