import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderItems, StatusIndicatorItems } from "@/data/uiKits/Avatar";
import Image from "next/image";
import { Col } from "reactstrap";

const StatusIndicator = () => {
  return (
    <Col xl="4" md="6">
      <CommonCardWrapper heading={CardHeaderItems.StatusIndicator} bodyClass="avatar-showcase">
        <div className="avatars">
          {StatusIndicatorItems.map((avatar, index) => (
            <div key={index} className="avatar">
              <Image
                className={avatar.className}
                src={`${ImagePath}/${avatar.path}`}
                alt={avatar.path || "avatarImage"}
                width={avatar.size}
                height={avatar.size}
                unoptimized
              />
              <div className={`status ${avatar.statusClass}`}></div>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default StatusIndicator;
