"use client";
import UserGroupChat from "@/components/chat/groupChat/UserGroupChat";
import { LeftSideBar } from "@/components/chat/privateChat/leftSideBar";
import { useAppDispatch } from "@/redux/hooks";
import { fetchChatApiData, fetchChatMemberApiData } from "@/redux/reducers/ChatSlice";
import { useEffect } from "react";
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
        <UserGroupChat />
      </Row>
    </Container>
  );
};

export default Page;
