"use client";
import ToDoBody from "@/components/toDo/toDoBody/ToDoBody";
import ToDoSidebar from "@/components/toDo/toDoSidebar/ToDoSidebar";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="email-wrap bookmark-wrap todo-wrap">
      <Row>
        <ToDoSidebar />
        <ToDoBody />
      </Row>
    </Container>
  );
};

export default Page;
