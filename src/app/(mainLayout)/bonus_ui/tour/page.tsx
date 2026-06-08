"use client";
import UserCard from "@/components/bonusUi/tour/UserCard";
import UserInfo from "@/components/bonusUi/tour/UserInfo";
import UserProfile from "@/components/bonusUi/tour/UserProfile";
import { TourSteps } from "@/data/bonusUi/Tour";
import type { TourGuideClient as TourGuideClientClass } from "@sjmc11/tourguidejs";
import { useEffect, useRef, useState } from "react";
import { Container, Row } from "reactstrap";

type TourGuideClientType = InstanceType<typeof TourGuideClientClass>;

const TourContainer = () => {
  const tourRef = useRef<TourGuideClientType | null>(null);
  const [isTourOpen, setIsTourOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    import("@sjmc11/tourguidejs").then((module) => {
      const TourGuideClient = module.TourGuideClient;
      if (isMounted) {
        tourRef.current = new TourGuideClient({ steps: TourSteps });

        if (isTourOpen) {
          tourRef.current.start();
        }
      }
    });

    return () => {
      isMounted = false;
      if (tourRef.current && typeof tourRef.current.exit === "function") {
        tourRef.current.exit();
      }
      tourRef.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsTourOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isTourOpen && tourRef.current) {
      tourRef.current.start();
    }
  }, [isTourOpen]);

  return (
    <Container fluid>
      <div className="user-profile">
        <Row>
          <UserProfile />
          <UserInfo />
          <UserCard />
        </Row>
      </div>
    </Container>
  );
};

export default TourContainer;
