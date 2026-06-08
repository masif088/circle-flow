import { Col, Container, Row } from "reactstrap";

const FooterLayout = () => {
  return (
    <footer className="footer">
      <Container fluid>
        <Row>
          <Col md={12} className="footer-copyright text-center">
            <p className="mb-0">{`Copyright ${new Date().getFullYear()} © Cuba Theme By Pixelstrap`}</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default FooterLayout;
