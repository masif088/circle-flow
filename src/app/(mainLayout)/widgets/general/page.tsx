"use client";
import ActivityHours from "@/components/widgets/general/ActivityHours";
import AllVisits from "@/components/widgets/general/AllVisits";
import AnalyticsCard from "@/components/widgets/general/AnalyticsCard";
import AverageCard from "@/components/widgets/general/AverageCard";
import CompareCard from "@/components/widgets/general/CompareCard";
import CoursesCard from "@/components/widgets/general/CoursesCard";
import GeneralCard from "@/components/widgets/general/GeneralCard";
import MetricsCard from "@/components/widgets/general/MetricsCard";
import SessionsDevice from "@/components/widgets/general/SessionsDevice";
import SocialCard from "@/components/widgets/general/SocialCard";
import WebsiteTraffic from "@/components/widgets/general/WebsiteTraffic";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row className="general-widget-wrapper">
        <GeneralCard />
        <AverageCard />
        <MetricsCard />
        <CoursesCard />
        <WebsiteTraffic />
        <SessionsDevice />
        <SocialCard />
        <CompareCard />
        <AnalyticsCard />
        <AllVisits />
        <ActivityHours />
      </Row>
    </Container>
  );
};

export default Page;
