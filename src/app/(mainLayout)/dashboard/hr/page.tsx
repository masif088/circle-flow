"use client";
import ApplicationsOverview from "@/components/dashboard/hr/ApplicationsOverview";
import AttendanceOverview from "@/components/dashboard/hr/AttendanceOverview";
import BirthdayCard from "@/components/dashboard/hr/BirthdayCard";
import CongratulationsBox from "@/components/dashboard/hr/CongratulationBox";
import EmployeeList from "@/components/dashboard/hr/EmployeeList";
import InterviewsScheduled from "@/components/dashboard/hr/InterviewsScheduled";
import LeaveRequest from "@/components/dashboard/hr/LeaveRequest";
import RecruitmentAnalysis from "@/components/dashboard/hr/RecruitmentAnalysis";
import TodaySchedule from "@/components/dashboard/hr/todaySchedule";
import TopCard from "@/components/dashboard/hr/TopCard";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-11">
      <Row>
        <Col xxl="8" className="box-col-12">
          <Row>
            <TopCard />
            <CongratulationsBox />
            <ApplicationsOverview />
            <EmployeeList />
            <AttendanceOverview />
            <BirthdayCard />
            <RecruitmentAnalysis />
          </Row>
        </Col>
        <Col xxl="4" className="box-col-12">
          <Row>
            <TodaySchedule />
            <InterviewsScheduled />
            <LeaveRequest />
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
