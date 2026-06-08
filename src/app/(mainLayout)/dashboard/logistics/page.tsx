"use client";
import AvgDeliveryDuration from "@/components/dashboard/logistics/AvgDeliveryDuration";
import FleetStatus from "@/components/dashboard/logistics/FleetStatus";
import LogisticsCard from "@/components/dashboard/logistics/LogisticsCard";
import OpenSalesOrders from "@/components/dashboard/logistics/OpenSalesOrders";
import ProfitCountry from "@/components/dashboard/logistics/ProfitCountry";
import ShipmentDetails from "@/components/dashboard/logistics/ShipmentDetails";
import ShipmentTracking from "@/components/dashboard/logistics/ShipmentTracking";
import VehiclesOverview from "@/components/dashboard/logistics/VehiclesOverview";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-13">
      <Row>
        <LogisticsCard />
        <ShipmentTracking />
        <AvgDeliveryDuration />
        <ShipmentDetails />
        <FleetStatus />
        <OpenSalesOrders />
        <ProfitCountry />
        <VehiclesOverview />
      </Row>
    </Container>
  );
};

export default Page;
