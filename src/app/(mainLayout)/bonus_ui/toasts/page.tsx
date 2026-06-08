"use client";
import ColorsScheme from "@/components/bonusUi/toasts/ColorsScheme";
import DefaultToast from "@/components/bonusUi/toasts/DefaultToast";
import LiveToast from "@/components/bonusUi/toasts/liveToast/LiveToast";
import MessageToasts from "@/components/bonusUi/toasts/messageToasts/MessageToasts";
import StackingToasts from "@/components/bonusUi/toasts/stackingToasts/StackingToasts";
import ToastPlacement from "@/components/bonusUi/toasts/toastPlacement/ToastPlacement";
import TranslucentToasts from "@/components/bonusUi/toasts/translucentToasts/TranslucentToasts";
import UniqueToast from "@/components/bonusUi/toasts/UniqueToast";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid className="default-toasts">
      <Row>
        <MessageToasts />
        <LiveToast />
        <ColorsScheme />
        <StackingToasts />
        <TranslucentToasts />
        <DefaultToast />
        <UniqueToast />
        <ToastPlacement />
      </Row>
    </Container>
  );
};

export default page;
