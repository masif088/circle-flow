import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AvatarImagesItems, CardHeaderItems } from "@/data/uiKits/Avatar";
import Image from "next/image";
import { Col } from "reactstrap";

const AvatarSizes = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderItems.AvatarSizes} bodyClass="avatar-showcase">
        <div className="avatars">
          {AvatarImagesItems.map((avatar, index) => (
            <div key={index} className="avatar">
              <Image
                className={avatar.className}
                src={`${ImagePath}/${avatar.path}`}
                alt={avatar.path || "avatarImage"}
                width={avatar.size}
                height={avatar.size}
                unoptimized
              />
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default AvatarSizes;
