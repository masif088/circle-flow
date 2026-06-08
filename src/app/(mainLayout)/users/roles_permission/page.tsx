"use client";
import RolesPermission from "@/components/users/rolesPermission";
import React from "react";
import { Container } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="role-permission-wrapper">
      <RolesPermission />
    </Container>
  );
};

export default Page;
