import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { ScrollableDropDownMenu } from "@/constants";
import { CountryDataList, ScrollableDropdownData } from "@/data/forms/FormWidget";
import { Typeahead } from "react-bootstrap-typeahead";
import { Card, CardBody, Col, Form } from "reactstrap";

const ScrollableDropdownMenu = () => {
  return (
    <Col sm="12" md="6">
      <Card className="title-line">
        <CommonCardHeader title={ScrollableDropDownMenu} span={ScrollableDropdownData} />
        <CardBody>
          <div id="scrollable-dropdown-menu">
            <Form className="theme-form">
              <div>
                <Typeahead options={CountryDataList} placeholder="Countries" id="Scrollable DropdownMenu" />
              </div>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ScrollableDropdownMenu;
