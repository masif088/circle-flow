import { Card, Col, Form } from "reactstrap";
import { BasicFloatingFooter } from "./BasicFloatingFooter";
import { BasicFloatingCardBody } from "./BasicFloatingCardBody";
import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BasicFloatingInputControls } from "@/constants";
import { FloatingInputData } from "@/data/forms/FormControls";

const BasicFloatingInputControl = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={BasicFloatingInputControls} span={FloatingInputData} />
        <Form className="theme-form" onSubmit={(e) => e.preventDefault()}>
          <BasicFloatingCardBody />
          <BasicFloatingFooter />
        </Form>
      </Card>
    </Col>
  );
};

export default BasicFloatingInputControl;
