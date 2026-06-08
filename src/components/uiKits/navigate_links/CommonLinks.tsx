import { Col, Row } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import {
  CardHeaderData,
  LinkHoverOpacityItems,
  LinkOffsetData,
  LinkOpacityItems,
  UnderlineOpacityLinks,
} from "@/data/uiKits/NavigateLinks";
import CommonLinksWrapper from "./CommonLinksWrapper";

const CommonLinks = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.CommonLinks}>
        <Row className="g-3">
          <CommonLinksWrapper data={LinkOpacityItems} className="link-opacity-wrapper" title="Link Opacity" />
          <CommonLinksWrapper
            data={LinkHoverOpacityItems}
            className="link-opacity-wrapper"
            title="Hovered Link Opacity"
          />
          <CommonLinksWrapper
            data={UnderlineOpacityLinks}
            className="underline-opacity-wrapper"
            title="Underline Opacity"
          />
          <CommonLinksWrapper data={LinkOffsetData} className="underline-opacity-wrapper" title="Underline Offset" />
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default CommonLinks;
