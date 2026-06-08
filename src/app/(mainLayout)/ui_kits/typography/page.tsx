"use client";
import BlockQuotesCard from "@/components/uiKits/typography/BlockQuotesCard";
import ColoredHeadings from "@/components/uiKits/typography/ColoredHeadings";
import DisplayHeading from "@/components/uiKits/typography/DisplayHeading";
import FontWeight from "@/components/uiKits/typography/FontWeight";
import Headings from "@/components/uiKits/typography/Headings";
import InlineTextElements from "@/components/uiKits/typography/InlineTextElements";
import Listing from "@/components/uiKits/typography/listing";
import TextColor from "@/components/uiKits/typography/TextColor";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <Headings />
        <ColoredHeadings />
        <FontWeight />
        <Listing />
        <DisplayHeading />
        <InlineTextElements />
        <TextColor />
        <BlockQuotesCard />
      </Row>
    </Container>
  );
};

export default Page;
