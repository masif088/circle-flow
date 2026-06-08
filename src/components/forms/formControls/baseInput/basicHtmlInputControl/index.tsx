import { Card, Col, Form } from "reactstrap";
import { BasicHtmlInputControls } from "@/constants";
import { BasicHtmlCardBody } from "./BasicHtmlCardBody";
import { BasicHtmlCardFooter } from "./BasicHtmlCardFooter";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BasicHTMLInputControlSubTitle } from "@/data/forms/FormControls";

const BasicHtmlInputControl = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={BasicHtmlInputControls} span={BasicHTMLInputControlSubTitle} />
        <Form className="theme-form" onSubmit={(e) => e.preventDefault()}>
          <BasicHtmlCardBody />
          <BasicHtmlCardFooter />
        </Form>
      </Card>
    </Col>
  );
};

export default BasicHtmlInputControl;
