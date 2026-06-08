import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { BasicInputGroup } from "@/constants";
import { BasicInputGroupData } from "@/data/forms/FormControls";
import { Card, Col } from "reactstrap";
import { BasicInputGroupsCardBody } from "./BasicInputGroupsCardBody";
import { BasicInputGroupsCardFooter } from "./BasicInputGroupsCardFooter";

const BasicInputGroups = () => {
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={BasicInputGroup} span={BasicInputGroupData} />
        <BasicInputGroupsCardBody />
        <BasicInputGroupsCardFooter />
      </Card>
    </Col>
  );
};

export default BasicInputGroups;
