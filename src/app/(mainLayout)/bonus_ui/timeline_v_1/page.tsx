"use client";
import AnimatedTimeline from "@/components/bonusUi/timeline/AnimatedTimeline";
import BasicTimeline from "@/components/bonusUi/timeline/BasicTimeline";
import HalfRoundedTimeline from "@/components/bonusUi/timeline/HalfRoundedTimeline";
import HorizontalTimeline from "@/components/bonusUi/timeline/HorizontalTimeline";
import HoverTimeline from "@/components/bonusUi/timeline/hoverTimeline/HoverTimeline";
import VariationTimeline from "@/components/bonusUi/timeline/variationTimeline/VariationTimeline";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <AnimatedTimeline />
        <BasicTimeline />
        <HoverTimeline />
        <VariationTimeline />
        <HorizontalTimeline />
        <HalfRoundedTimeline />
      </Row>
    </Container>
  );
};

export default page;
