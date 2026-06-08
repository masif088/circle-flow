import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, HeadingBadgeList } from "@/data/uiKits/TagPills";
import { JSX } from "react";
import { Badge, Col } from "reactstrap";

const InlineTextElements = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.BadgeHeadings} bodyClass="badge-heading">
        {HeadingBadgeList.map((item, index) => {
          const HeadingTag = `h${item.level}` as keyof JSX.IntrinsicElements;
          return (
            <HeadingTag key={index} className="mb-4">
              {item.text} <Badge color="secondary">{item.badgeText}</Badge>
            </HeadingTag>
          );
        })}
      </CommonCardWrapper>
    </Col>
  );
};
export default InlineTextElements;
