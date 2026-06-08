import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { PreFetchHeading } from "@/constants";
import { CountryDataList, PreFetchData } from "@/data/forms/FormWidget";
import { Typeahead } from "react-bootstrap-typeahead";
import { Card, CardBody, Col, Form } from "reactstrap";

const PreFetch = () => {
  return (
    <Col sm="12" md="6">
      <Card className="title-line">
        <CommonCardHeader title={PreFetchHeading} span={PreFetchData} />
        <CardBody>
          <div id="the-basics">
            <Form className="theme-form">
              <div>
                <Typeahead options={CountryDataList} placeholder="Countries" id="PreFetch" />
              </div>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PreFetch;
