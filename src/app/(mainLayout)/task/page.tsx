"use client";
import TackList from "@/components/tasks/taskList";
import TaskSidebar from "@/components/tasks/taskSidebar";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="main-tasks">
      <div className="email-wrap bookmark-wrap">
        <Row className="main-bookmark">
          <TaskSidebar />
          <TackList />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
