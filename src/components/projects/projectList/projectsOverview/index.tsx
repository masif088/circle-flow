import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { Card, CardBody, Col, Row } from "reactstrap";
import HighlightsRating from "./HighlightsRating";
import ProfessionalsTeam from "./ProfessionalsTeam";
import ProjectCostPerformance from "./ProjectCostPerformance";
import TotalProjects from "./TotalProjects";

const ProjectsOverview = () => {
  return (
    <Col md="12" className="project-list">
      <Card>
        <CommonCardHeader title="Projects Overview" />
        <CardBody>
          <Row className="g-3">
            <ProjectCostPerformance />
            <HighlightsRating />
            <ProfessionalsTeam />
            <TotalProjects />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ProjectsOverview;
