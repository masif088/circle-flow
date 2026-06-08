"use client";
import FaqWidgets from "@/components/faq/FaqWidgets";
import FeaturedTutorials from "@/components/faq/FeaturedTutorials";
import LatestArticlesVideos from "@/components/faq/LatestArticlesVideos";
import BrowseArticles from "@/components/knowledgeBase/BrowseArticles";
import KnowledgeSearch from "@/components/knowledgeBase/KnowledgeSearch";
import { LatestArticlesVideosKnowledge } from "@/data/Knowledgebase";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <KnowledgeSearch />
        <FaqWidgets />
        <BrowseArticles />
        <FeaturedTutorials />
        <LatestArticlesVideos data={LatestArticlesVideosKnowledge} />
      </Row>
    </Container>
  );
};

export default Page;
