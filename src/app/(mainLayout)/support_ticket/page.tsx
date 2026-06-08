"use client";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import TicketList from "@/components/supportTicket/TicketList";
import TicketTable from "@/components/supportTicket/ticketTable";
import { SupportTicketList } from "@/constants";
import { SupportTicketSubTitle } from "@/data/SupportTicket";
import React from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="support-ticket">
      <Row>
        <Col sm="12">
          <Card>
            <CommonCardHeader title={SupportTicketList} span={SupportTicketSubTitle} />
            <CardBody>
              <TicketList />
              <TicketTable />
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
