import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { AvatarGroupsItems, CardHeaderItems } from "@/data/uiKits/Avatar";
import Image from "next/image";
import { Col } from "reactstrap";

const Grouping = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderItems.Grouping} bodyClass="avatar-showcase">
        <div className="avatars">
          {AvatarGroupsItems.map((group, i) => (
            <div key={i} className="customers d-inline-block avatar-group">
              <ul>
                {group.map((avatar, j) => (
                  <li key={j} className="d-inline-block">
                    <Image
                      className={avatar.className}
                      src={`${ImagePath}/${avatar.path}`}
                      alt={avatar.path || "avatarImage"}
                      width={avatar.size}
                      height={avatar.size}
                      unoptimized
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default Grouping;
