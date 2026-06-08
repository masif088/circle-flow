"use client";
import AllProjects from "@/components/dashboard/projects/AllProjects";
import EstimatedProject from "@/components/dashboard/projects/EstimatedProject";
import ExpensesCard from "@/components/dashboard/projects/ExpensesCard";
import PriorityTask from "@/components/dashboard/projects/PriorityTask";
import ProjectCard from "@/components/dashboard/projects/ProjectCard";
import ProjectsAnalysis from "@/components/dashboard/projects/ProjectsAnalysis";
import RecentActivity from "@/components/dashboard/projects/RecentActivity";
import TaskStatistics from "@/components/dashboard/projects/TaskStatistics";
import TeamPerformance from "@/components/dashboard/projects/TeamPerformance";
import TodayTask from "@/components/dashboard/projects/TodayTask";
import UpcomingDeadlines from "@/components/dashboard/projects/UpcomingDeadlines";
import React from "react";
import { Col, Container, Row } from "reactstrap";

const Page = () => {
  return (
    <Container fluid className="dashboard-12">
      <Row>
        <Col xxl="6" className="box-col-12">
          <Row className="small-stats">
            <ProjectCard />
            <PriorityTask />
          </Row>
        </Col>
        <TaskStatistics />
        <TodayTask />
        <AllProjects />
        <EstimatedProject />
        <TeamPerformance />
        <ExpensesCard />
        <UpcomingDeadlines />
        <ProjectsAnalysis />
        <RecentActivity />
      </Row>
    </Container>
  );
};

export default Page;
