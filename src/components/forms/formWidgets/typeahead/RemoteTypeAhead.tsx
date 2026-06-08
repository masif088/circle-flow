import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { RemotetypeAheadHeading } from "@/constants";
import { MoviesList, RemoteTypeHeadData } from "@/data/forms/FormWidget";
import { Typeahead } from "react-bootstrap-typeahead";
import { Card, CardBody, Col, Form } from "reactstrap";

const RemoteTypeAhead = () => {
  return (
    <Col sm="12" md="6">
      <Card className="title-line">
        <CommonCardHeader title={RemotetypeAheadHeading} span={RemoteTypeHeadData} />
        <CardBody>
          <div id="remote">
            <Form className="theme-form">
              <div>
                <Typeahead options={MoviesList} placeholder="Choose Option" id="Remote TypeAhead" />
              </div>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default RemoteTypeAhead;
