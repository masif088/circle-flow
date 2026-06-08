"use client";
import LoginForm from "@/components/auth/LoginForm";
import React, { useEffect } from "react";
import { Col, Container, Row } from "reactstrap";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import ConfigDB from "@/config/themeConfig";

const Page = () => {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/dashboard/default");
    }
  }, [session, router]);

  useEffect(() => {
    document.documentElement.style.setProperty("--theme-default", ConfigDB.color.primary_color);
    document.documentElement.style.setProperty("--theme-secondary", ConfigDB.color.secondary_color);
    document.body.classList.add(ConfigDB.color.mix_background_layout);
    const mode = localStorage.getItem("mode-cuba");
    if (mode) {
      document.body.classList.add(mode);
    }
  }, []);

  if (session) return null;

  return (
    <Container className="p-0" fluid>
      <Row className="m-0">
        <Col xs="12" className="p-0">
          <div className="login-card login-dark">
            <LoginForm />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Page;
