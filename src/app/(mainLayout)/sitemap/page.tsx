"use client";
import DefaultSitemap from "@/components/sitemap/DefaultSitemap";
import TreeStructureSitemap from "@/components/sitemap/TreeStructureSitemap";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="sitemap-wrapper">
      <Row>
        <DefaultSitemap />
        <TreeStructureSitemap />
      </Row>
    </Container>
  );
};

export default Page;
