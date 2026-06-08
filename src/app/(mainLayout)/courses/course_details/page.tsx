"use client";
import CommonCoursesFilter from "@/components/courses/commonCoursesFilter";
import BlogDetails from "@/components/courses/courseDetails/BlogDetails";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BlogDetails />
        <CommonCoursesFilter />
      </Row>
    </Container>
  );
};

export default Page;
