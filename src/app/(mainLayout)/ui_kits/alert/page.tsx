"use client";

import AdditionalAlert from "@/components/uiKits/alert/AdditionalAlert";
import AlertWithIcons from "@/components/uiKits/alert/AlertWithIcons";
import CommonLinkColor from "@/components/uiKits/alert/CommonLinkColor";
import CustomAlertPopup from "@/components/uiKits/alert/CustomAlertPopup";
import DismissingDarkAlert from "@/components/uiKits/alert/DismissingDarkAlert";
import DismissingLightAlert from "@/components/uiKits/alert/DismissingLightAlert";
import IconswithAlerts from "@/components/uiKits/alert/IconswithAlerts";
import LeftBorderAlert from "@/components/uiKits/alert/LeftBorderAlert";
import LiveAlert from "@/components/uiKits/alert/LiveAlert";
import OutlineDarkLightAlerts from "@/components/uiKits/alert/OutlineDarkLightAlerts";
import { AlertColorData, AlertLightColorData, CardHeaderData } from "@/data/uiKits/Alert";
import React from "react";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container className="main-accordion" fluid>
      <div className="user-profile">
        <Row>
          <CommonLinkColor title={CardHeaderData.LinkColorinDarkTheme} data={AlertColorData} bodyClass="dark-alert-msg" text />
          <CommonLinkColor title={CardHeaderData.LinkColorinLightTheme} data={AlertLightColorData} text />
          <OutlineDarkLightAlerts />
          <AlertWithIcons />
          <LiveAlert />
          <DismissingLightAlert />
          <DismissingDarkAlert />
          <LeftBorderAlert />
          <CustomAlertPopup />
          <IconswithAlerts />
          <AdditionalAlert />
        </Row>
      </div>
    </Container>
  );
};

export default page;
