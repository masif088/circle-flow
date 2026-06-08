import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AvatarRatioItems, CardHeaderItems } from "@/data/uiKits/Avatar";
import Image from "next/image";
import { Col } from "reactstrap";

const Ratio = () => {
  return (
    <Col lg="6">
      <CommonCardWrapper heading={CardHeaderItems.Ratio} bodyClass="avatar-showcase">
        <div className="avatars">
          {AvatarRatioItems.map((avatar, index) => (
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

export default Ratio;
