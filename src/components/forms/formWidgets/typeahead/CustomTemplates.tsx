import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { CustomTemplate } from "@/constants";
import { CustomTemplateData, OscarWinnerData } from "@/data/forms/FormWidget";
import { Typeahead } from "react-bootstrap-typeahead";
import { Card, CardBody, Col, Form } from "reactstrap";

const CustomTemplates = () => {
  return (
    <Col sm="12" md="6">
      <Card className="title-line">
        <CommonCardHeader title={CustomTemplate} span={CustomTemplateData} />
        <CardBody>
          <div id="custom-templates">
            <Form className="theme-form">
              <div>
                <Typeahead options={OscarWinnerData} placeholder="Oscar winners" id="Custom Templates" />
              </div>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default CustomTemplates;
