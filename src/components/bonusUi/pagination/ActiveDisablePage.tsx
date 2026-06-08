import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DefaultPageData } from "@/data/bonusUi/Pagination";
import { Col } from "reactstrap";
import DefaultPaginationList from "./common/DefaultPaginationList";

const ActiveDisablePage = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.ActiveDisablePage}>
        <DefaultPaginationList pageColor="success" data={DefaultPageData} active disabled />
      </CommonCardWrapper>
    </Col>
  );
};
export default ActiveDisablePage;
