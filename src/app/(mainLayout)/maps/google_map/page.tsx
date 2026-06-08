"use client";
import BasicMap from "@/components/maps/googleMaps/BasicMap";
import MarkerMaps from "@/components/maps/googleMaps/MarkerMaps";
import PolygonsMap from "@/components/maps/googleMaps/PolygonsMap";
import PolylineMaps from "@/components/maps/googleMaps/PolylineMaps";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BasicMap />
        <MarkerMaps />
        <PolygonsMap />
        <PolylineMaps />
      </Row>
    </Container>
  );
};

export default Page;
