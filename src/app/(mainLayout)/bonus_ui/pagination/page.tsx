"use client";
import ActiveDisablePage from "@/components/bonusUi/pagination/ActiveDisablePage";
import DefaultPagination from "@/components/bonusUi/pagination/DefaultPagination";
import IconPagination from "@/components/bonusUi/pagination/IconPagination";
import PaginationAlign from "@/components/bonusUi/pagination/PaginationAlign";
import PaginationSize from "@/components/bonusUi/pagination/PaginationSize";
import RoundedPagination from "@/components/bonusUi/pagination/RoundedPagination";
import { Container, Row } from "reactstrap";

const page = () => {
  return (
    <Container fluid>
      <Row>
        <DefaultPagination />
        <ActiveDisablePage />
        <IconPagination />
        <RoundedPagination />
        <PaginationAlign />
        <PaginationSize />
      </Row>
    </Container>
  );
};

export default page;
