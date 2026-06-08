"use client";
import SvgIcon from "@/utils/SvgIcon";
import { Button, Col, Container } from "reactstrap";

const Page = () => {
  return (
    <div className="error-wrapper">
      <Container>
        <SvgIcon iconId="error-500" />
        <Col md="8" className="offset-md-2">
          <h3>Server Error</h3>
          <p className="sub-content">The server couldn&apos;t finish processing your request due to an error.</p>
        </Col>
        <div>
          <Button color="primary" size="lg" href="/sample_page">
            BACK TO HOME PAGE
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default Page;
