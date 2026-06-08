"use client";
import ActiveCourses from "@/components/dashboard/onlineCourse/ActiveCourses";
import ActivityHours from "@/components/dashboard/onlineCourse/ActivityHours";
import CompletedCourse from "@/components/dashboard/onlineCourse/CompletedCourse";
import HelloCard from "@/components/dashboard/onlineCourse/HelloCard";
import LearningOverview from "@/components/dashboard/onlineCourse/LearningOverview";
import MyCourse from "@/components/dashboard/onlineCourse/MyCourse";
import TodayProgress from "@/components/dashboard/onlineCourse/TodayProgress";
import TopMentors from "@/components/dashboard/onlineCourse/TopMentors";
import UpcomingCourses from "@/components/dashboard/onlineCourse/UpcomingCourses";
import UpcomingSchedule from "@/components/dashboard/onlineCourse/UpcomingSchedule";
import React from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-3">
      <Row className="size-column">
        <HelloCard />
        <TodayProgress />
        <LearningOverview />
        <ActivityHours />
        <UpcomingCourses />
        <TopMentors />
        <CompletedCourse />
        <MyCourse />
        <UpcomingSchedule />
        <ActiveCourses />
      </Row>
    </Container>
  );
};

export default Page;
