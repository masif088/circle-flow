"use client";
import Wishlist from "@/components/ecommerce/wishlist";
import React from "react";
import { Container } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="common-cart">
      <Wishlist />
    </Container>
  );
};

export default Page;
