import AnimatedAvatar from "@/components/uiKits/avatars/AnimatedAvatar";
import AvatarSizes from "@/components/uiKits/avatars/AvatarSizes";
import BadgeIndicator from "@/components/uiKits/avatars/BadgeIndicator";
import Grouping from "@/components/uiKits/avatars/Grouping";
import InitialLetterAvatar from "@/components/uiKits/avatars/InitialLetterAvatar";
import Ratio from "@/components/uiKits/avatars/Ratio";
import Shapes from "@/components/uiKits/avatars/Shapes";
import StatusIndicator from "@/components/uiKits/avatars/StatusIndicator";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container className="main-accordion" fluid>
      <div className="user-profile">
        <Row>
          <AvatarSizes />
          <StatusIndicator />
          <Shapes />
          <Ratio />
          <Grouping />
          <BadgeIndicator />
          <InitialLetterAvatar />
          <AnimatedAvatar />
        </Row>
      </div>
    </Container>
  );
};

export default page;
