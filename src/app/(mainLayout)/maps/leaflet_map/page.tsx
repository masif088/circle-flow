"use client";
import AustraliaMap from "@/components/maps/leafletMaps/AustraliaMap";
import IndiaMap from "@/components/maps/leafletMaps/IndiaMap";
import UsaMap from "@/components/maps/leafletMaps/UsaMap";
import WorldMap from "@/components/maps/leafletMaps/WorldMap";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <WorldMap />
        <UsaMap />
        <IndiaMap />
        <AustraliaMap />
      </Row>
    </Container>
  );
};

export default Page;
