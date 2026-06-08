"use client";
import BasicDropdown from "@/components/uiKits/dropdown/common/BasicDropdown";
import DarkDropdown from "@/components/uiKits/dropdown/DarkDropdown";
import DropdownOptions from "@/components/uiKits/dropdown/DropdownOptions";
import DropdownSizing from "@/components/uiKits/dropdown/DropdownSizing";
import DropdownWithInput from "@/components/uiKits/dropdown/DropdownWithInput";
import HeadingDropdown from "@/components/uiKits/dropdown/HeadingDropdown";
import HelperCard from "@/components/uiKits/dropdown/HelperCard";
import SplitDropdown from "@/components/uiKits/dropdown/SplitDropdown";
import UniqueDropdown from "@/components/uiKits/dropdown/uniqueDropdown";
import {
  AlignmentData,
  BasicDropdownData,
  CardHeaderData,
  DividerCommonData,
  JustifyData,
  RoundedDropdownData,
} from "@/data/uiKits/Dropdown";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid>
      <Row>
        <BasicDropdown
          title={CardHeaderData.BasicDropdown}
          data={BasicDropdownData}
          colClass="col-xl-6"
          bodyClass="rtl-dropdown"
        />
        <BasicDropdown
          title={CardHeaderData.RoundedDropdown}
          data={RoundedDropdownData}
          colClass="col-xl-6"
          toggleClass="rtl-dropdown rounded-pill"
        />
        <SplitDropdown />
        <HeadingDropdown />
        <DropdownWithInput />
        <DarkDropdown />
        <UniqueDropdown />
        <BasicDropdown
          title={CardHeaderData.JustifyContentTitle}
          data={JustifyData}
          colClass="col-lg-6 order-xxl-0 order-lg-2"
          bodyClass="dropdown-basic m-0"
        />
        <BasicDropdown
          title={CardHeaderData.Alignments}
          data={AlignmentData}
          colClass="col-lg-12"
          bodyClass="dark-dropdown-box"
        />
        <HelperCard />
        <BasicDropdown
          title={CardHeaderData.DividerDropdown}
          data={DividerCommonData}
          colClass="col-lg-6 order-xxl-0 order-lg-1"
          bodyClass="rtl-dropdown"
          toggleClass="rounded-pill dropdown-toggle"
        />
        <DropdownSizing />
        <DropdownOptions />
      </Row>
    </Container>
  );
};

export default Page;
