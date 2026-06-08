import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AvatarBadgeItems, CardHeaderItems } from "@/data/uiKits/Avatar";
import Image from "next/image";
import { Badge, Col } from "reactstrap";

const BadgeIndicator = () => {
  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderItems.BadgeIndicator} bodyClass="avatar-showcase">
        <div className="avatars badge-avatar">
          {AvatarBadgeItems.map((avatar, index) => (
            <div key={index} className="avatar position-relative">
              <Image
                className={avatar.className}
                src={`${ImagePath}/${avatar.path}`}
                alt={avatar.path || "avatarImage"}
                width={avatar.size}
                height={avatar.size}
                unoptimized
              />
              <Badge color={avatar.color} className={`${avatar.badgeClass} position-absolute rounded-circle`}>
                {avatar.badgeText}
              </Badge>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default BadgeIndicator;
