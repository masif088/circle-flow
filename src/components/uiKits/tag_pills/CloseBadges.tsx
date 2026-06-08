import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, TextBadges } from "@/data/uiKits/TagPills";
import Link from "next/link";
import { XCircle } from "react-feather";
import { Badge, Col } from "reactstrap";

const CloseBadges = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.CloseBadges}>
        <div className="badge-spacing image-badges">
          {TextBadges.map((item, index) => (
            <Badge key={index} className={item.spanClass} color={item.spanClass}>
              {item.text}
              <Link href={Href} className="ms-1">
                <XCircle className={`ms-1 ${item.iconClass}`} />
              </Link>
            </Badge>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default CloseBadges;
