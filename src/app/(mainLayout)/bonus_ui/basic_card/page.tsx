"use client";
import BasicCard from "@/components/bonusUi/basicCard/BasicCard";
import DarkCard from "@/components/bonusUi/basicCard/DarkCard";
import FlatCard from "@/components/bonusUi/basicCard/FlatCard";
import HeadingIcon from "@/components/bonusUi/basicCard/HeadingIcon";
import InfoColorCard from "@/components/bonusUi/basicCard/InfoColorCard";
import WithoutShadow from "@/components/bonusUi/basicCard/WithoutShadow";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <BasicCard />
        <FlatCard />
        <WithoutShadow />
        <HeadingIcon />
        <DarkCard />
        <InfoColorCard />
      </Row>
    </Container>
  );
};

export default page;
