"use client";
import AbsolutePrimary from "@/components/bonusUi/creativeCard/AbsolutePrimary";
import AbsoluteSecondary from "@/components/bonusUi/creativeCard/AbsoluteSecondary";
import AddTitleCard from "@/components/bonusUi/creativeCard/AddTitleCard";
import AddTitleCardHoverImage from "@/components/bonusUi/creativeCard/AddTitleCardHoverImage";
import AddTitleCardImage from "@/components/bonusUi/creativeCard/AddTitleCardImage";
import BorderBottom from "@/components/bonusUi/creativeCard/BorderBottom";
import BorderLeft from "@/components/bonusUi/creativeCard/BorderLeft";
import BorderPrimary from "@/components/bonusUi/creativeCard/BorderPrimary";
import BorderRight from "@/components/bonusUi/creativeCard/BorderRight";
import BorderSecondary from "@/components/bonusUi/creativeCard/BorderSecondary";
import BorderTop from "@/components/bonusUi/creativeCard/BorderTop";
import BorderWarning from "@/components/bonusUi/creativeCard/BorderWarning";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row className="effective-card ">
        <AddTitleCard />
        <AddTitleCardImage />
        <AddTitleCardHoverImage />
        <BorderLeft />
        <BorderRight />
        <BorderTop />
        <BorderBottom />
        <BorderPrimary />
        <BorderWarning />
        <BorderSecondary />
        <AbsolutePrimary />
        <AbsoluteSecondary />
      </Row>
    </Container>
  );
};

export default page;
