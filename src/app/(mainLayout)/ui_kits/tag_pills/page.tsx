"use client";
import CommonBadges from "@/components/shared/CommonBadges";
import InlineTextElements from "@/components/uiKits/tag_pills/BadgeHeadings";
import CloseBadges from "@/components/uiKits/tag_pills/CloseBadges";
import ImageBadges from "@/components/uiKits/tag_pills/ImageBadges";
import ImageCloseBadges from "@/components/uiKits/tag_pills/ImageCloseBadges";
import PositionedBadges from "@/components/uiKits/tag_pills/PositionedBadges";
import { BadgeIconData, BadgeList, BadgesData, CardHeaderData } from "@/data/uiKits/TagPills";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container className="main-accordion" fluid>
      <Row>
        <CommonBadges heading={CardHeaderData.BadgesContextual} data={BadgesData} />
        <CommonBadges heading={CardHeaderData.BadgesOutlineContextual} data={BadgeList} />
        <CommonBadges heading={CardHeaderData.PillContextual} data={BadgesData} roundedPills />
        <CommonBadges heading={CardHeaderData.PillOutline} data={BadgeList} roundedPills />
        <CommonBadges heading={CardHeaderData.NumberBadges} data={BadgesData} number />
        <CommonBadges heading={CardHeaderData.NumberPillBadges} data={BadgesData} number className="rounded-circle badge-p-space" />
        <CommonBadges heading={CardHeaderData.BadgeTagwithIcons} data={BadgeIconData} icon />
        <CommonBadges heading={CardHeaderData.RoundedPillswithIcons} data={BadgeIconData} icon className="rounded-circle p-2" />
        <InlineTextElements />
        <PositionedBadges />
        <ImageBadges />
        <CloseBadges />
        <ImageCloseBadges />
      </Row>
    </Container>
  );
};

export default Page;
