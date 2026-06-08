"use client";
import FaqWidgets from "@/components/faq/FaqWidgets";
import FeaturedTutorials from "@/components/faq/FeaturedTutorials";
import LatestArticlesVideos from "@/components/faq/LatestArticlesVideos";
import QuickQuestions from "@/components/faq/quickQuestions/QuickQuestions";
import { LatestArticlesVideosFaq } from "@/data/FAQ";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <div className="faq-wrap">
        <Row>
          <FaqWidgets />
          <QuickQuestions />
          <FeaturedTutorials />
          <LatestArticlesVideos rowClass="faq-wrapper" data={LatestArticlesVideosFaq} />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
