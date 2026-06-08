"use client";
import UserList from "@/components/users/userList";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="user-list-wrapper">
      <Row>
        <UserList />
      </Row>
    </Container>
  );
};

export default Page;
