import { useCallback, useState } from "react";
import { Card, CardBody, Col, Row, TabContent, TabPane } from "reactstrap";
import Activity from "./activity";
import Attachment from "./attachment";
import Finance from "./finance";
import ProjectHeader from "./ProjectHeader";
import ProjectsNav from "./ProjectsNav";
import Status from "./status";
import Summary from "./summary";
import Team from "./team";

const ProjectDetails = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);
  return (
    <>
      <Col xxl="2" xl="3" className="recent-xl-23 box-col-3">
        <Card>
          <CardBody>
            <ProjectsNav activeCallBack={activeCallBack} steps={steps} />
          </CardBody>
        </Card>
      </Col>
      <Col xxl="10" xl="9" className="recent-xl-77 box-col-9">
        <Row>
          <ProjectHeader />
          <Col xs="12">
            <TabContent className="dark-field shipping-content shipping-wizard basic-wizard" activeTab={steps}>
              <TabPane tabId={1}>
                <Summary />
              </TabPane>
              <TabPane tabId={2}>
                <Status />
              </TabPane>
              <TabPane tabId={3}>
                <Finance />
              </TabPane>
              <TabPane tabId={4}>
                <Team />
              </TabPane>
              <TabPane tabId={5}>
                <Attachment />
              </TabPane>
              <TabPane tabId={6}>
                <Activity />
              </TabPane>
            </TabContent>
          </Col>
        </Row>
      </Col>
    </>
  );
};
export default ProjectDetails;
