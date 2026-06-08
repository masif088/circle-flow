"use client";
import CommonCoursesFilter from "@/components/courses/commonCoursesFilter";
import BlogBoxGrid from "@/components/courses/courseListView/BlogBoxGrid";
import BlogBoxList from "@/components/courses/courseListView/BlogBoxList";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <Col xl="9" className="order-xl-0 order-1 box-col-12">
          <Row>
            <BlogBoxList />
            <BlogBoxGrid />
          </Row>
        </Col>
        <CommonCoursesFilter />
      </Row>
    </Container>
  );
};

export default Page;
