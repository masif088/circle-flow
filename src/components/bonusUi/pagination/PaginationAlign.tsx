import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AlignBottomData, AlignCenterData, CardHeaderData, DefaultPageData } from "@/data/bonusUi/Pagination";
import { Col } from "reactstrap";
import DefaultPaginationList from "./common/DefaultPaginationList";

const PaginationAlign = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.PaginationAlign}>
        <DefaultPaginationList pageClass="m-b-30" pageColor="warning" data={DefaultPageData} />
        <DefaultPaginationList
          pageClass="m-b-30"
          pageColor="danger"
          data={AlignCenterData}
          active
          listClass="justify-content-center"
        />
        <DefaultPaginationList
          pageClass="m-b-30"
          pageColor="success"
          data={AlignBottomData}
          listClass="justify-content-end"
        />
      </CommonCardWrapper>
    </Col>
  );
};
export default PaginationAlign;
