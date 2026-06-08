"use client";
import Details from "@/components/users/userProfile/Details";
import Profile from "@/components/users/userProfile/Profile";
import UserInfo from "@/components/users/userProfile/UserInfo";
import { Container, Row } from "reactstrap";
import { useSession } from "next-auth/react";
import { useEffect, useState, useCallback } from "react";
import { getUserById } from "@dataconnect/generated";

const Page = () => {
  const { data: session } = useSession();
  const [userData, setUserData] = useState<any>(null);
  const uid = (session?.user as any)?.id;

  const fetchUserData = useCallback(async () => {
    if (!uid) return;
    try {
      const res = await getUserById({ id: uid }, { fetchPolicy: "SERVER_ONLY" });
      if (res.data?.user) {
        setUserData(res.data.user);
      }
    } catch (err) {
      console.error("Error fetching user data from SQL Connect:", err);
    }
  }, [uid]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  return (
    <Container fluid>
      <div className="user-profile">
        <Row>
          <Profile user={userData || { id: uid, email: session?.user?.email }} onRefresh={fetchUserData} />
          <UserInfo user={userData || { id: uid, email: session?.user?.email }} />
          <Details user={userData || { id: uid, email: session?.user?.email }} onRefresh={fetchUserData} />
        </Row>
      </div>
    </Container>
  );
};

export default Page;
