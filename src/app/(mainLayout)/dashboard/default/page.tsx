"use client";
import ActivityLog from "@/components/dashboard/default/ActivityLog";
import BuyNow from "@/components/dashboard/default/BuyNow";
import ManageAppointments from "@/components/dashboard/default/ManageAppointments";
import MonthlyTarget from "@/components/dashboard/default/MonthlyTarget";
import RecentOrders from "@/components/dashboard/default/RecentOrders";
import SalesOverview from "@/components/dashboard/default/SalesOverview";
import SalesReport from "@/components/dashboard/default/SalesReport";
import StatCard from "@/components/dashboard/default/StatCard";
import TopCustomers from "@/components/dashboard/default/TopCustomers";
import Visitors from "@/components/dashboard/default/Visitors";
import WelcomeCard from "@/components/dashboard/default/WelcomeCard";
import { DashboardStatsData1, DashboardStatsData2 } from "@/data/dashboard/Default";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="default-dashboard">
      <Row className="widget-grid">
        <WelcomeCard />
        <StatCard data={DashboardStatsData1} />
        <StatCard data={DashboardStatsData2} />
        <Visitors />
        <TopCustomers />
        <SalesOverview />
        <MonthlyTarget />
        <ActivityLog />
        <RecentOrders />
        <BuyNow />
        <SalesReport />
        <ManageAppointments />
      </Row>
    </Container>
  );
};

export default Page;
