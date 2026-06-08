import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { RandomSuggestionsTitle } from "@/constants";
import { RandomSuggestionsOption, RandomSuggestionsSubtitle } from "@/data/forms/FormWidget";
import { Select } from "antd";
import { Card, CardBody, Col, Form, Row } from "reactstrap";

const RandomSuggestions = () => {
  return (
    <Col sm="6">
      <Card className="title-line">
        <CommonCardHeader title={RandomSuggestionsTitle} span={RandomSuggestionsSubtitle} />
        <CardBody>
          <Form>
            <Row className="g-3">
              <Col xl="3" sm="6">
                <Select
                  className="w-100"
                  mode="tags"
                  defaultValue={[
                    { label: "A+", value: "A+" },
                    { label: "Accent", value: "Accent" },
                  ]}
                  options={RandomSuggestionsOption}
                />
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default RandomSuggestions;
