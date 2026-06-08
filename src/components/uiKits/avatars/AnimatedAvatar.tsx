import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AvatarPingStatusItems, CardHeaderItems } from "@/data/uiKits/Avatar";
import Image from "next/image";
import { Col } from "reactstrap";

const AnimatedAvatar = () => {
  return (
    <Col lg="4">
      <CommonCardWrapper heading={CardHeaderItems.AnimatedAvatar} bodyClass="avatar-showcase">
        <div className="avatars">
          {AvatarPingStatusItems.map((avatar, index) => (
            <div key={index} className="avatar">
              <Image
                className={avatar.className}
                src={`${ImagePath}/${avatar.path}`}
                alt={avatar.path || "avatarImage"}
                width={avatar.size}
                height={avatar.size}
                unoptimized
              />
              <div className={`status ${avatar.statusClass} animation-ping`}></div>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default AnimatedAvatar;
