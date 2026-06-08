import { LearningFilterTitle } from "@/constants";
import { useState } from "react";
import { Button, Col, Row } from "reactstrap";
import Categories from "./Categories";
import UpcomingCourses from "./UpcomingCourses";
import FindCourseCard from "./findCourseCard";

const CommonCoursesFilter = () => {
  const [open, setOpen] = useState(false);

  return (
    <Col xl="3" className="box-col-12 learning-filter">
      <div className="md-sidebar">
        <Button onClick={() => setOpen(!open)} color="primary" className="md-sidebar-toggle">
          {LearningFilterTitle}
        </Button>
        <div className={`md-sidebar-aside job-sidebar custom-scrollbar ${open ? "open" : ""}`}>
          <div className="default-according style-1 faq-accordion job-accordion" id="accordionoc">
            <Row>
              <FindCourseCard />
              <Categories />
              <UpcomingCourses />
            </Row>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default CommonCoursesFilter;
