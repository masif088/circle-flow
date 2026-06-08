"use client";
import AllVisits from "@/components/dashboard/analytics/AllVisits";
import AnalyticsCard from "@/components/dashboard/analytics/AnalyticsCard";
import AnalyticsTreadCard from "@/components/dashboard/analytics/AnalyticsTradeCard";
import LiveUsers from "@/components/dashboard/analytics/LiveUsers";
import PageAnalytics from "@/components/dashboard/analytics/PageAnalytics";
import ReferralsbyVisits from "@/components/dashboard/analytics/ReferralsbyVisits";
import SessionBrowser from "@/components/dashboard/analytics/SessionBrowser";
import SessionsCountries from "@/components/dashboard/analytics/SessionsCountries";
import SessionsDevice from "@/components/dashboard/analytics/SessionsDevice";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-10">
      <Row>
        <AllVisits />
        <ReferralsbyVisits />
        <SessionsCountries />
        <AnalyticsCard />
        <PageAnalytics />
        <AnalyticsTreadCard />
        <LiveUsers />
        <SessionsDevice />
        <SessionBrowser />
      </Row>
    </Container>
  );
};

export default Page;
