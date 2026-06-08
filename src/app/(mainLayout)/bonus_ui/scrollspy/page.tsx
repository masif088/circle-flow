"use client";
import CustomScrollSpy from "@/components/bonusUi/scrollspy/CustomScrollSpy";
import ListGroupScrollSpy from "@/components/bonusUi/scrollspy/ListGroupScrollSpy";
import NavbarScrollspy from "@/components/bonusUi/scrollspy/NavbarScrollspy";
import NestedScrollspy from "@/components/bonusUi/scrollspy/NestedScrollspy";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid className="main-scrollspy">
      <Row>
        <NavbarScrollspy />
        <NestedScrollspy />
        <ListGroupScrollSpy />
        <CustomScrollSpy />
      </Row>
    </Container>
  );
};

export default page;
