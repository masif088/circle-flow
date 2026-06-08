"use client";
import AcademicPerformance from "@/components/dashboard/schoolManagement/AcademicPerformance";
import Attendance from "@/components/dashboard/schoolManagement/Attendance";
import NewStudents from "@/components/dashboard/schoolManagement/NewStudents";
import PerformanceOverview from "@/components/dashboard/schoolManagement/PerformanceOverview";
import RightSidebar from "@/components/dashboard/schoolManagement/RightSidebar";
import SchoolCalendar from "@/components/dashboard/schoolManagement/SchoolCalendar";
import SchoolCard from "@/components/dashboard/schoolManagement/SchoolCard";
import SchoolFinance from "@/components/dashboard/schoolManagement/SchoolFinance";
import SchoolPerformance from "@/components/dashboard/schoolManagement/SchoolPerformance";
import Students from "@/components/dashboard/schoolManagement/Students";
import TodayTask from "@/components/dashboard/schoolManagement/TodayTask";
import TopStudents from "@/components/dashboard/schoolManagement/TopStudents";
import UnpaidFees from "@/components/dashboard/schoolManagement/UnpaidFees";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-7">
      <Row>
        <Col xxl="9" className="box-col-12">
          <Row>
            <AcademicPerformance />
            <SchoolPerformance />
            <SchoolCard />
            <SchoolFinance />
            <PerformanceOverview />
            <SchoolCalendar />
            <TodayTask />
          </Row>
        </Col>
        <RightSidebar />
        <UnpaidFees />
        <TopStudents />
        <Students />
        <NewStudents />
        <Attendance />
      </Row>
    </Container>
  );
};

export default Page;
