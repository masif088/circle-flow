import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, IconListData } from "@/data/bonusUi/Pagination";
import { Col } from "reactstrap";
import DefaultPaginationList from "./common/DefaultPaginationList";

const IconPagination = () => {
  return (
    <Col md="6">
      <CommonCardWrapper heading={CardHeaderData.IconPagination}>
        <DefaultPaginationList pageColor="secondary" data={IconListData} />
      </CommonCardWrapper>
    </Col>
  );
};
export default IconPagination;
