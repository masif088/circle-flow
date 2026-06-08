import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { MultipleSectionWithHeader } from "@/constants";
import { MultipleSectionHeaderData, MultiWithHeaderData } from "@/data/forms/FormWidget";
import { Typeahead } from "react-bootstrap-typeahead";
import { Card, CardBody, Col, Form } from "reactstrap";

const MultipleSectionsWithHeaders = () => {
  return (
    <Col sm="12" md="6">
      <Card className="title-line">
        <CommonCardHeader title={MultipleSectionWithHeader} span={MultipleSectionHeaderData} />
        <CardBody>
          <div id="multiple-datasets">
            <Form className="theme-form">
              <div>
                <Typeahead
                  id="multiple-typeahead"
                  labelKey={"name"}
                  multiple
                  options={MultiWithHeaderData}
                  placeholder="Choose a state..."
                  clearButton
                />
              </div>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MultipleSectionsWithHeaders;
