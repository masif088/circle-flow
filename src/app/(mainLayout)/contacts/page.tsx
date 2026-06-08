"use client";
import LeftContactAside from "@/components/contacts/leftContactAside";
import RightContactAside from "@/components/contacts/rightContactAside";
import React, { useCallback, useState } from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  const [activeTab, setActiveTab] = useState(1);
  const changeTab = useCallback((tab: number) => {
    setActiveTab(tab);
  }, []);

  return (
    <Container fluid>
      <div className="email-wrap bookmark-wrap">
        <Row className="main-bookmark">
          <LeftContactAside activeTab={activeTab} setActiveTab={setActiveTab} changeTab={changeTab} />
          <RightContactAside activeTab={activeTab} />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
