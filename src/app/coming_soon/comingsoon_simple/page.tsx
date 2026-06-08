"use client";
import SimpleComingSoon from "@/components/comingSoon/SimpleComingSoon";
import React from "react";
import { Container } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="p-0">
      <SimpleComingSoon />
    </Container>
  );
};

export default Page;
