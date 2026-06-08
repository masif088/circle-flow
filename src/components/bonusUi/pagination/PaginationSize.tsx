import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DefaultPageData } from "@/data/bonusUi/Pagination";
import { Col } from "reactstrap";
import DefaultPaginationList from "./common/DefaultPaginationList";

const PaginationSize = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultPagination}>
        <DefaultPaginationList pageClass="m-b-30" pageColor="info" size="lg" data={DefaultPageData} />
        <DefaultPaginationList pageClass="m-b-30" pageColor="info" size="md" data={DefaultPageData} />
        <DefaultPaginationList pageClass="m-b-30" pageColor="info" size="sm" data={DefaultPageData} />
      </CommonCardWrapper>
    </Col>
  );
};
export default PaginationSize;
