import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { BadgeDatas, CardHeaderData } from "@/data/uiKits/TagPills";
import Image from "next/image";
import { Badge, Col } from "reactstrap";

const ImageBadges = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.ImageBadges}>
        <div className="badge-spacing image-badges">
          {BadgeDatas.map((item, idx) => (
            <Badge key={idx} className={item.spanClass} color={item.spanClass}>
              <Image
                src={`${ImagePath}/${item.path}`}
                alt="user"
                className={item.imageClass}
                width={24}
                height={100}
                unoptimized
              />
              {item.text}
            </Badge>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default ImageBadges;
