import { SalesOverviewData, VendorEarning, VendorOrders, VendorProducts } from "@/data/ecommerce/Seller";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  UncontrolledDropdown,
} from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SalesOverview = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);
  return (
    <Col xs="12">
      <Card className="sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Sales Overview</h5>
            <div className="card-header-right-icon">
              <UncontrolledDropdown className="icon-dropdown">
                <DropdownToggle caret color="transparent">
                  <i className="icon-more-alt"></i>
                </DropdownToggle>
                <DropdownMenu end>
                  <DropdownItem>Today</DropdownItem>
                  <DropdownItem>Tomorrow</DropdownItem>
                  <DropdownItem>Yesterday</DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="social-tabs">
            <Nav className="custom-scrollbar">
              {SalesOverviewData.map((data) => (
                <NavItem key={data.id}>
                  <NavLink
                    className={`social-box bg-7-${data.bg} ${steps === data.id ? "active" : ""}`}
                    onClick={() => activeCallBack(data.id)}
                  >
                    <div className="frame-image">
                      <div className={`outline-20-${data.bg}`}>
                        <div className={`bg-20-${data.bg}`}>
                          <SvgIcon iconId={data.icon} />
                        </div>
                      </div>
                    </div>
                    <span>{data.title}</span>
                  </NavLink>
                </NavItem>
              ))}
            </Nav>
            <TabContent activeTab={steps}>
              <TabPane tabId={1}>
                <div>
                  <div>
                    <Chart options={VendorEarning} series={VendorEarning.series} type="area" height={230} />
                  </div>
                </div>
              </TabPane>
              <TabPane tabId={2}>
                <div>
                  <div>
                    <Chart options={VendorOrders} series={VendorOrders.series} type="area" height={230} />
                  </div>
                </div>
              </TabPane>
              <TabPane tabId={3}>
                <div>
                  <div>
                    <Chart options={VendorProducts} series={VendorProducts.series} type="area" height={230} />
                  </div>
                </div>
              </TabPane>
            </TabContent>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SalesOverview;
