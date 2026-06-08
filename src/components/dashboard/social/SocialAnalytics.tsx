import { AnalysisSeries, BaseAnalysisOptions, SocialTabs } from "@/data/dashboard/Social";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Card, CardBody, CardHeader, Col, Nav, TabContent, TabPane } from "reactstrap";
import CommonDropdown from "../default/CommonDropdown";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SocialAnalytics = () => {
  const [activeTab, setActiveTab] = useState("1");
  return (
    <Col md="7" className="od-xl-7">
      <Card className="sales-report">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Social Analytics</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 analytics-data">
          <ul className="balance-data">
            <li>
              <span className="circle bg-primary"></span>
              <span className="c-light ms-1">Followers</span>
            </li>
            <li>
              <span className="circle bg-secondary"> </span>
              <span className="c-light ms-1">Comments</span>
            </li>
            <li>
              <span className="circle bg-success"></span>
              <span className="c-light ms-1">Likes</span>
            </li>
          </ul>
          <div className="social-tabs">
            <Nav pills className="custom-scrollbar">
              {SocialTabs.map((tab, i) => (
                <a
                  key={i}
                  className={`social-box bg-7-${tab.bg} ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <div className="frame-image">
                    <div className={`outline-10-${tab.bg}`}>
                      <div className={`bg-10-${tab.bg}`}>
                        <i className={tab.icon}></i>
                      </div>
                    </div>
                  </div>
                  <span>{tab.label}</span>
                </a>
              ))}
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId="1">
                <Chart options={BaseAnalysisOptions} series={AnalysisSeries.youtube} type="bar" height={350} />
              </TabPane>
              <TabPane tabId="2">
                <Chart options={BaseAnalysisOptions} series={AnalysisSeries.facebook} type="bar" height={350} />
              </TabPane>
              <TabPane tabId="3">
                <Chart options={BaseAnalysisOptions} series={AnalysisSeries.instagram} type="bar" height={350} />
              </TabPane>
              <TabPane tabId="4">
                <Chart options={BaseAnalysisOptions} series={AnalysisSeries.linkedin} type="bar" height={350} />
              </TabPane>
              <TabPane tabId="5">
                <Chart options={BaseAnalysisOptions} series={AnalysisSeries.twitter} type="bar" height={350} />
              </TabPane>
            </TabContent>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SocialAnalytics;
