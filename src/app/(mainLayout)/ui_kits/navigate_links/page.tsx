"use client";
import BackgroundColorOpacity from "@/components/uiKits/navigate_links/BackgroundColorOpacity";
import BorderOpacity from "@/components/uiKits/navigate_links/BorderOpacity";
import CommonLinks from "@/components/uiKits/navigate_links/CommonLinks";
import LinkUnderlines from "@/components/uiKits/navigate_links/LinkUnderlines";
import LinkUtilities from "@/components/uiKits/navigate_links/LinkUtilities";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <LinkUtilities />
        <LinkUnderlines />
        <BorderOpacity />
        <BackgroundColorOpacity />
        <CommonLinks />
      </Row>
    </Container>
  );
};

export default Page;
