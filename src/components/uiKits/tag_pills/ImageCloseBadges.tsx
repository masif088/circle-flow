import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href, ImagePath } from "@/constants";
import { CardHeaderData, UserBadges } from "@/data/uiKits/TagPills";
import Image from "next/image";
import Link from "next/link";
import { XCircle } from "react-feather";
import { Badge, Col } from "reactstrap";

const ImageCloseBadges = () => {
  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.ImageCloseBadges}>
        <div className="badge-spacing image-badges">
          {UserBadges.map((item, index) => (
            <Badge key={index} className={item.spanClass} color={item.spanClass}>
              <Image
                src={`${ImagePath}/${item.image}`}
                alt="user"
                className={item.imageClass}
                width={24}
                height={100}
                unoptimized
              />
              {item.text}
              <span className="vr mx-2"></span>
              <Link href={Href}>
                <XCircle className={`ms-1 ${item.iconStrokeClass}`} />
              </Link>
            </Badge>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ImageCloseBadges;
