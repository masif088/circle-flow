"use client";
import AllCampaigns from "@/components/dashboard/social/AllCampaigns";
import AnalyticsCards from "@/components/dashboard/social/AnalyticsCards";
import EmpoweringGrowth from "@/components/dashboard/social/EmpoweringGrowth";
import FacebookCampaign from "@/components/dashboard/social/FacebookCampaign";
import InstagramSubscribers from "@/components/dashboard/social/InstagramSubscribers";
import SocialAnalytics from "@/components/dashboard/social/SocialAnalytics";
import SocialCard from "@/components/dashboard/social/SocialCard";
import TopFollowersCountry from "@/components/dashboard/social/TopFollowersCountry";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-5">
      <Row>
        <SocialCard />
        <EmpoweringGrowth />
        <InstagramSubscribers />
        <FacebookCampaign />
        <AllCampaigns />
        <AnalyticsCards />
        <SocialAnalytics />
        <TopFollowersCountry />
      </Row>
    </Container>
  );
};

export default Page;
