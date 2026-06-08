import { Col, Row } from "reactstrap";
import ActivityLog from "./ActivityLog";
import EducationAndEmployment from "./EducationAndEmployment";
import HobbiesAndInterests from "./HobbiesAndInterests";
import PeopleYouMayKnow from "./PeopleYouMayKnow";
import LeftBar from "../../common/leftBar/LeftBar";
import { PeopleKnow, ViewProfile } from "@/constants";
import RightBar from "../../common/rightBar/RightBar";

const AboutTab = () => {
  return (
    <Row>
      <Col xl="3" lg="12" md="5" className="box-col-4 xl-40">
        <div className="default-according style-1 faq-accordion">
          <LeftBar />
        </div>
      </Col>
      <Col xl="6" className="box-col-8e xl-60" lg="12" md="7">
        <Row>
          <PeopleYouMayKnow heading={PeopleKnow} />
          <HobbiesAndInterests />
          <EducationAndEmployment />
          <PeopleYouMayKnow heading={ViewProfile} />
          <ActivityLog />
        </Row>
      </Col>
      <Col xl="3" className="box-col-12 xl-100">
        <div className="default-according style-1 faq-accordion job-accordion">
            <RightBar />
        </div>
      </Col>
    </Row>
  );
};

export default AboutTab;
