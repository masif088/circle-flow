"use client";
import MdeExampleOne from "@/components/editors/mdeEditor/MdeExampleOne";
import MdeExampleTwo from "@/components/editors/mdeEditor/MdeExampleTwo";
import React from "react";
import { Container } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <MdeExampleOne />
      <MdeExampleTwo />
    </Container>
  );
};

export default Page;
