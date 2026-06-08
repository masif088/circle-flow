"use client";
import AJAXRequestAlert from "@/components/bonusUi/sweetAlert/AJAXRequestAlert";
import AnimatedAlert from "@/components/bonusUi/sweetAlert/AnimatedAlert";
import AutoCloseTimer from "@/components/bonusUi/sweetAlert/AutoCloseTimer";
import BasicAlert from "@/components/bonusUi/sweetAlert/BasicAlert";
import ComprehensiveRTLSupport from "@/components/bonusUi/sweetAlert/ComprehensiveRTLSupport";
import ConfirmationAlert from "@/components/bonusUi/sweetAlert/ConfirmationAlert";
import ConfirmationWithApprovals from "@/components/bonusUi/sweetAlert/ConfirmationWithApprovals";
import ConfirmationWithTriggers from "@/components/bonusUi/sweetAlert/ConfirmationWithTriggers";
import CustomPositionedDialog from "@/components/bonusUi/sweetAlert/CustomPositionedDialog";
import DateAlert from "@/components/bonusUi/sweetAlert/DateAlert";
import DismissAlert from "@/components/bonusUi/sweetAlert/DismissAlert";
import ImageRichMessage from "@/components/bonusUi/sweetAlert/ImageRichMessage";
import PasswordGeneratorAlert from "@/components/bonusUi/sweetAlert/PasswordGeneratorAlert";
import PositionAlert from "@/components/bonusUi/sweetAlert/PositionAlert";
import RegistrationForm from "@/components/bonusUi/sweetAlert/RegistrationForm";
import RichHtmlAlert from "@/components/bonusUi/sweetAlert/RichHtmlAlert";
import TitleWithText from "@/components/bonusUi/sweetAlert/TitleWithText";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <PositionAlert position="top-start" color="secondary" title={CardHeaderData.PositionTopStart} />
        <PositionAlert position="top-end" color="info" title={CardHeaderData.PositionTopEnd} />
        <PositionAlert position="bottom-start" color="warning" title={CardHeaderData.PositionBottomStart} />
        <PositionAlert position="bottom-end" color="primary" title={CardHeaderData.PositionBottomEnd} />
        <BasicAlert />
        <TitleWithText />
        <DismissAlert />
        <RichHtmlAlert />
        <ConfirmationAlert />
        <AnimatedAlert />
        <ConfirmationWithTriggers />
        <ImageRichMessage />
        <AutoCloseTimer />
        <AJAXRequestAlert />
        <ConfirmationWithApprovals />
        <ComprehensiveRTLSupport />
        <PasswordGeneratorAlert />
        <DateAlert />
        <CustomPositionedDialog />
        <RegistrationForm />
      </Row>
    </Container>
  );
};

export default page;
