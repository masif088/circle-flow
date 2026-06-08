"use client";
import CrmCards from "@/components/dashboard/crm/CrmCards";
import Deals from "@/components/dashboard/crm/Deals";
import FinanceOverview from "@/components/dashboard/crm/FinanceOverview";
import Leads from "@/components/dashboard/crm/Leads";
import LeadSource from "@/components/dashboard/crm/LeadSource";
import RevenuePipeline from "@/components/dashboard/crm/RevenuePipeline";
import Sales from "@/components/dashboard/crm/Sales";
import SalesPerWeek from "@/components/dashboard/crm/SalesPerWeek";
import ToDoList from "@/components/dashboard/crm/ToDoList";
import React from "react";
import { Container, Row, Col } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-09">
      <Row>
        <CrmCards />
        <Col xxl="6" className="box-col-12">
          <Row>
            <Sales />
            <RevenuePipeline />
          </Row>
        </Col>
        <ToDoList />
        <FinanceOverview />
        <Deals />
        <Leads />
        <SalesPerWeek />
        <LeadSource />
      </Row>
    </Container>
  );
};

export default Page;
