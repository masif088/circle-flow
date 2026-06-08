"use client";

import SvgIcon from "@/utils/SvgIcon";
import { Button, Col, Container } from "reactstrap";

const Page = () => {
  return (
    <div className="error-wrapper">
      <Container>
        <SvgIcon iconId="error-404" />
        <Col md="8" className="offset-md-2">
          <h3>We Could not Find This Page</h3>
          <p className="sub-content">
            You may not be able to find the page you are searching for, or it may have been relocated or renamed.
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
