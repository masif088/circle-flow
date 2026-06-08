"use client";
import UserCards from "@/components/users/userCards";
import React from "react";
import { Container } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="social-user-cards">
        <UserCards />
    </Container>
  );
};

export default Page;
