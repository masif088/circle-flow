import { Href, ImagePath } from "@/constants";
import {
  ClothingList,
  ElectronicsList,
  FurnitureList,
  JewelryList,
  RecentOrdersItems,
  ShoesList,
  SportsList,
} from "@/data/dashboard/ECommerce";
import Image from "next/image";
import { useState } from "react";
import { Card, CardBody, CardHeader, Col, Nav, TabContent, TabPane, UncontrolledTooltip } from "reactstrap";
import CommonTable from "./CommonTable";

const RecentOrders = () => {
  const [activeTab, setActiveTab] = useState("1");

  return (
    <Col xxl="5" xl="4" className="box-col-4 ord-xl-vi box-ord-6">
      <Card className="recent-order">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Recent Orders</h5>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="recent-sliders">
            <Nav pills className="recent-order-scroll custom-scrollbar">
              {RecentOrdersItems.map((order) => (
                <a
                  key={order.id}
                  className={`frame-box ${activeTab === order.id ? "active" : ""}`}
                  onClick={() => setActiveTab(order.id)}
                  href={Href}
                >
                  <span id={order.title}>
                    <span className="frame-image">
                      <Image src={`${ImagePath}/${order.image}`} alt={order.alt} width={25} height={25} unoptimized />
                    </span>
                  </span>
                  <UncontrolledTooltip target={order.title}>{order.title}</UncontrolledTooltip>
                </a>
              ))}
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId="1">
                <CommonTable data={FurnitureList} />
              </TabPane>
              <TabPane tabId="2">
                <CommonTable data={SportsList} />
              </TabPane>
              <TabPane tabId="3">
                <CommonTable data={ElectronicsList} />
              </TabPane>
              <TabPane tabId="4">
                <CommonTable data={JewelryList} />
              </TabPane>
              <TabPane tabId="5">
                <CommonTable data={ClothingList} />
              </TabPane>
              <TabPane tabId="6">
                <CommonTable data={ShoesList} />
              </TabPane>
            </TabContent>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default RecentOrders;
