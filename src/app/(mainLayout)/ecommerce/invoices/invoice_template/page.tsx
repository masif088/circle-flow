"use client";
import Invoice6Details from "@/components/ecommerce/invoices/invoice6/Invoice6Details";
import Invoice6Header from "@/components/ecommerce/invoices/invoice6/Invoice6Header";
import Invoice6ItemsTable from "@/components/ecommerce/invoices/invoice6/Invoice6ItemsTable";
import Invoice6Summary from "@/components/ecommerce/invoices/invoice6/Invoice6Summary";
import { Card, CardBody, Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container>
      <Row>
        <Col sm="12">
          <Card>
            <CardBody>
              <div className="invoice">
                <div>
                  <Invoice6Header />
                  <Invoice6Details />
                  <Invoice6ItemsTable />
                  <Invoice6Summary />
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
