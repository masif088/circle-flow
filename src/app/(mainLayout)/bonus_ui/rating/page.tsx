"use client";
import AnimatedHeartRating from "@/components/bonusUi/rating/AnimatedHeartRating";
import AnimatedRating from "@/components/bonusUi/rating/AnimatedRating";
import HalfStarRating from "@/components/bonusUi/rating/HalfStarRating";
import RangeRating from "@/components/bonusUi/rating/RangeRating";
import ResetRating from "@/components/bonusUi/rating/ResetRating";
import SliderEmojiRating from "@/components/bonusUi/rating/SliderEmojiRating";
import StarMessageRating from "@/components/bonusUi/rating/StarMessageRating";
import StarRating from "@/components/bonusUi/rating/StarRating";
import StrokeStarRating from "@/components/bonusUi/rating/StrokeStarRating";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <StarRating />
        <StrokeStarRating />
        <StarMessageRating />
        <ResetRating />
        <SliderEmojiRating />
        <RangeRating />
        <HalfStarRating />
        <AnimatedRating />
        <AnimatedHeartRating />
      </Row>
    </Container>
  );
};

export default page;
