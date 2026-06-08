import { Button, Col } from "reactstrap";

const Invoice6Summary = () => {
  return (
    <Col sm="12" className="text-center mt-3 print-btn">
      <Button color="primary" className="me-2" onClick={() => window.print()}>
        Print
      </Button>
      <Button color="secondary">Cancel</Button>
    </Col>
  );
};

export default Invoice6Summary;
