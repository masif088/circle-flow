"use client";
import SvgIcon from "@/utils/SvgIcon";
import { Button, Col, Container } from "reactstrap";

const Page = () => {
  return (
    <div className="error-wrapper">
      <Container>
        <SvgIcon iconId="error-403" />
        <Col md="8" className="offset-md-2">
          <h3>Forbidden Error</h3>
          <p className="sub-content">
            If you receive a 403 Forbidden error, either verify your access privileges or get in touch with the server
            administrator to obtain the necessary authorization.
          </p>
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
