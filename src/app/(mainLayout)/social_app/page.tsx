"use client";
import SocialAppTabContent from "@/components/socialApp/userContext/UserContext";
import UserProfile from "@/components/socialApp/userProfile/UserProfile";
import React, { useCallback, useState } from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  const [activeTab, setActiveTab] = useState(1);
  const callback = useCallback((tab: number) => setActiveTab(tab), []);

  return (
    <Container fluid className="social-app-profile1">
      <div className="user-profile social-app-profile">
        <Row>
          <UserProfile callback={callback} />
          <SocialAppTabContent activeTab={activeTab} />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
