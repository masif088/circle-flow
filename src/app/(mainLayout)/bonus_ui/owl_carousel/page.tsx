"use client";
import AutoPlayVariant from "@/components/bonusUi/carousel/AutoPlayVariant";
import CrossFade from "@/components/bonusUi/carousel/CrossFade";
import DarkVariant from "@/components/bonusUi/carousel/DarkVariant";
import DisableTouchSwiping from "@/components/bonusUi/carousel/DisableTouchSwiping";
import EffectCoverflowSlider from "@/components/bonusUi/carousel/EffectCoverflow";
import IndividualInterval from "@/components/bonusUi/carousel/IndividualInterval";
import MouseWheelVariant from "@/components/bonusUi/carousel/MouseWheelVariant";
import NestedSwiper from "@/components/bonusUi/carousel/NestedSwiper";
import SlidesOnly from "@/components/bonusUi/carousel/SlidesOnly";
import VerticalSlider from "@/components/bonusUi/carousel/VerticalSlider";
import WithCaptions from "@/components/bonusUi/carousel/WithCaptions";
import WithControls from "@/components/bonusUi/carousel/WithControls";
import WithIndicators from "@/components/bonusUi/carousel/WithIndicators";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <h4 className="mb-3 common-title">Carousel with Bootstrap</h4>
      <Row>
        <SlidesOnly />
        <WithControls />
        <WithIndicators />
        <WithCaptions />
        <CrossFade />
        <IndividualInterval />
        <DisableTouchSwiping />
        <DarkVariant />
      </Row>
      <h4 className="mb-3 mt-sm-5 mt-3 common-title">Swiper Sliders</h4>
      <Row>
        <VerticalSlider />
        <NestedSwiper />
        <MouseWheelVariant />
        <AutoPlayVariant />
        <EffectCoverflowSlider />
      </Row>
    </Container>
  );
};

export default page;
