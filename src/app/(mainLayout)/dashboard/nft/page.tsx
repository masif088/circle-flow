"use client";
import Artworks from "@/components/dashboard/nft/Artworks";
import ChartCard from "@/components/dashboard/nft/ChartCard";
import Creators from "@/components/dashboard/nft/Creators";
import DiscoverCard from "@/components/dashboard/nft/DiscoverCard";
import ExploreArtworks from "@/components/dashboard/nft/ExploreArtworks";
import Income from "@/components/dashboard/nft/Income";
import LiveAuctions from "@/components/dashboard/nft/LiveAuctions";
import NFTCollections from "@/components/dashboard/nft/NFTCollections";
import Statistics from "@/components/dashboard/nft/Statistics";
import TopNft from "@/components/dashboard/nft/TopNft";
import TopNftCard from "@/components/dashboard/nft/TopNftCard";
import TrendingBids from "@/components/dashboard/nft/TrendingBids";
import TrendingCreator from "@/components/dashboard/nft/TrendingCreator";
import WelcomeWalter from "@/components/dashboard/nft/WelcomeWalter";
import React from "react";
import { Container, Row, Col } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-6">
      <Row>
        <TrendingCreator />
        <DiscoverCard />
        <WelcomeWalter />
        <Income />
        <TrendingBids />
        <ChartCard />
        <Col xxl="9" xl="8" className="box-col-12">
          <Row>
            <ExploreArtworks />
            <TopNft />
            <Statistics />
            <TopNftCard />
          </Row>
        </Col>
        <LiveAuctions />
        <Creators />
        <NFTCollections />
        <Artworks />
      </Row>
    </Container>
  );
};

export default Page;
