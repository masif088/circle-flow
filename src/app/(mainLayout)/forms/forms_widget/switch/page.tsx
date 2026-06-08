"use client";
import BordersWithIcons from "@/components/forms/formWidgets/switch/BordersWithIcons";
import CustomSwitch from "@/components/forms/formWidgets/switch/CustomSwitch";
import DisabledOutlineSwitch from "@/components/forms/formWidgets/switch/DisabledOutlineSwitch";
import Iconsswitch from "@/components/forms/formWidgets/switch/IconsSwitch";
import SwitchSizing from "@/components/forms/formWidgets/switch/SwitchSizing";
import SwitchWithIcons from "@/components/forms/formWidgets/switch/SwitchWithIcons";
import UncheckedSwitch from "@/components/forms/formWidgets/switch/UncheckedSwitch";
import VariationOfSwitches from "@/components/forms/formWidgets/switch/variationOfSwitches";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <CustomSwitch />
        <Iconsswitch />
        <UncheckedSwitch />
        <BordersWithIcons />
        <DisabledOutlineSwitch />
        <VariationOfSwitches />
        <SwitchSizing />
        <SwitchWithIcons />
      </Row>
    </Container>
  );
};

export default Page;
