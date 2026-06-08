"use client";
import Bookmark from "@/components/bookmarks";
import SideBar from "@/components/bookmarks/sideBar";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <div className="email-wrap bookmark-wrap">
        <Row className="main-bookmark">
          <SideBar />
          <Bookmark />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
