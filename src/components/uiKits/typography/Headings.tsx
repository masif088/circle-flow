import CommonCardWrapper from "@/components/shared/CardWrapper";
import TableWrapper from "@/components/shared/TableWrapper";
import { CardHeaderItems, HeadingItems, HeadingTableHead } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const Headings = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderItems.Heading}>
        <div className="custom-scrollbar">
          <TableWrapper headingTableHead={HeadingTableHead} cardBodyData={HeadingItems} />
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default Headings;
