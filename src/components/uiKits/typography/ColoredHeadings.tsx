import CommonCardWrapper from "@/components/shared/CardWrapper";
import TableWrapper from "@/components/shared/TableWrapper";
import { CardHeaderItems, ColoredHeadingsItems, ColorHeadItems } from "@/data/uiKits/Typography";
import { Col } from "reactstrap";

const ColoredHeadings = () => {
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderItems.ColoredHeadings}>
        <TableWrapper headingTableHead={ColorHeadItems} cardBodyData={ColoredHeadingsItems} />
      </CommonCardWrapper>
    </Col>
  );
};
export default ColoredHeadings;
