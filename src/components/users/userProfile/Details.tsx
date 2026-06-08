import { DetailsUsersData, UserProfileItem } from "@/data/Users";
import { useCallback, useState } from "react";
import { Card, CardBody, CardHeader, Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "reactstrap";
import Notifications from "./Notifications";
import RecentActivity from "./RecentActivity";
import Settings from "./Settings";
import Tasks from "./Tasks";
import SvgIcon from "@/utils/SvgIcon";


interface DetailsProps {
  user?: any;
  onRefresh?: () => void;
}

const Details = ({ user, onRefresh }: DetailsProps) => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <Col xs="12">
      <Row className="scope-bottom-wrapper user-profile-wrapper">
        <Col xxl="3" xl="4" className="user-xl-25 box-col-4">
          <Card>
            <CardBody>
              <Nav className="sidebar-left-icons" pills>
                {DetailsUsersData.map((data) => (
                  <NavItem key={data.id}>
                    <NavLink className={`${steps === data.id ? "active" : ""}`} onClick={() => activeCallBack(data.id)}>
                      <div className="nav-rounded">
                        <div className="product-icons">{!data.svgIcon ? <i className={`fa ${data.icon}`}></i> : <SvgIcon iconId={data.svgIcon} />}</div>
                      </div>
                      <div className="product-tab-content">
                        <h6>{data.title}</h6>
                      </div>
                    </NavLink>
                  </NavItem>
                ))}
              </Nav>
            </CardBody>
          </Card>
        </Col>
        <Col xxl="9" xl="8" className="user-xl-75 box-col-8e">
          <Row>
            <Col xs="12">
              <TabContent activeTab={steps}>
                <TabPane tabId={1}>
                  <RecentActivity />
                </TabPane>
                <TabPane tabId={2}>
                  <Card>
                    <CardHeader>
                      <h5>Tasks</h5>
                    </CardHeader>
                    <CardBody className="projects-wrapper">
                      <Row className="g-4">
                        {UserProfileItem.map((item, index) => (
                          <Tasks key={index} item={item} />
                        ))}
                      </Row>
                    </CardBody>
                  </Card>
                </TabPane>
                <TabPane tabId={3}>
                  <Notifications />
                </TabPane>
                <TabPane tabId={4}>
                  <Settings user={user} onRefresh={onRefresh} />
                </TabPane>
              </TabContent>
            </Col>
          </Row>
        </Col>
      </Row>
    </Col>
  );
};

export default Details;
