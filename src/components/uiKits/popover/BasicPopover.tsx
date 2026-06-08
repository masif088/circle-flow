import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BasicPopoverData, CardHeaderData } from "@/data/uiKits/Popover";
import { Fragment } from "react";
import { Col } from "reactstrap";
import CommonPopover from "./common/CommonPopover";

const BasicPopover = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.BasicPopover} bodyClass="common-flex popover-wrapper">
        {BasicPopoverData &&
          BasicPopoverData.map((item, index) => (
            <Fragment key={index}>
              <CommonPopover data={item} />
            </Fragment>
          ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default BasicPopover;
