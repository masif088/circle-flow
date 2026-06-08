import React, { useCallback, useState } from "react";
import { Card, CardBody, Col, Row, TabContent, TabPane } from "reactstrap";
import { ProjectListHead } from "./ProjectListHead";
import { ProjectListData } from "@/data/Projects";
import CommonProjectListCard from "./CommonProjectListCard";

const ProjectList = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);
  const [ProjectData] = useState(ProjectListData);

  return (
    <>
      <ProjectListHead activeCallBack={activeCallBack} steps={steps} />
      <Col sm="12">
        <Card>
          <CardBody className="projects-wrapper">
            <TabContent activeTab={steps}>
              <TabPane tabId={1}>
                <Row className="g-4">
                  {ProjectData.map((item, i) => (
                    <CommonProjectListCard item={item} key={i} />
                  ))}
                </Row>
              </TabPane>
              <TabPane tabId={2}>
                <Row className="g-4">
                  {ProjectData.filter((item) => item.label === "In Progress").map((item, i) => (
                    <CommonProjectListCard item={item} key={i} />
                  ))}
                </Row>
              </TabPane>
              <TabPane tabId={3}>
                <Row className="g-4">
                  {ProjectData.filter((item) => item.label === "Pending").map((item, i) => (
                    <CommonProjectListCard item={item} key={i} />
                  ))}
                </Row>
              </TabPane>
              <TabPane tabId={4}>
                <Row className="g-4">
                  {ProjectData.filter((item) => item.label === "Completed").map((item, i) => (
                    <CommonProjectListCard item={item} key={i} />
                  ))}
                </Row>
              </TabPane>
            </TabContent>
          </CardBody>
        </Card>
      </Col>
    </>
  );
};

export default ProjectList;
