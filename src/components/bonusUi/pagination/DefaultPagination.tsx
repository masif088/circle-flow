import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DefaultPageData } from "@/data/bonusUi/Pagination";
import { Col } from "reactstrap";
import DefaultPaginationList from "./common/DefaultPaginationList";

const DefaultPagination = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultPagination}>
        <DefaultPaginationList pageColor="primary" data={DefaultPageData} />
      </CommonCardWrapper>
    </Col>
  );
};
export default DefaultPagination;
