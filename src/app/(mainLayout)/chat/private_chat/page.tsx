"use client";
import { LeftSideBar } from "@/components/chat/privateChat/leftSideBar";
import UserChat from "@/components/chat/privateChat/userChat";
import { useAppDispatch } from "@/redux/hooks";
import { fetchChatApiData, fetchChatMemberApiData } from "@/redux/reducers/ChatSlice";
import React, { useEffect } from "react";
import { Container, Row } from "reactstrap";

const Page = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchChatMemberApiData());
    dispatch(fetchChatApiData());
  }, [dispatch]);

  return (
    <Container fluid>
      <Row className="g-0">
        <LeftSideBar />
        <UserChat />
      </Row>
    </Container>
  );
};

export default Page;
