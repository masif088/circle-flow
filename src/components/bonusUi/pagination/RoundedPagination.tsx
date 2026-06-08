import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, RoundedListData } from "@/data/bonusUi/Pagination";
import { Col } from "reactstrap";
import DefaultPaginationList from "./common/DefaultPaginationList";

const RoundedPagination = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.RoundedPagination}>
        <DefaultPaginationList pageColor="dark" data={RoundedListData} classLink="rounded-circle" listClass="gap-2" />
      </CommonCardWrapper>
    </Col>
  );
};
export default RoundedPagination;
