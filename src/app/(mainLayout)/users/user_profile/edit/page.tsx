"use client";
import EditProfile from "@/components/users/addUser/EditProfile";
import MyProfile from "@/components/users/addUser/MyProfile";
import React, { useCallback, useEffect, useState } from "react";
import { Container, Row } from "reactstrap";
import { useSession } from "next-auth/react";
import { getUserById } from "@dataconnect/generated";

const EditProfilePage = () => {
  const { data: session } = useSession();
  const uid = (session?.user as any)?.id;

  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchUserData = useCallback(async () => {
    if (!uid) return;
    setLoading(true);
    try {
      const res = await getUserById({ id: uid }, { fetchPolicy: "SERVER_ONLY" });
      if (res.data?.user) {
        setUserData(res.data.user);
      } else {
        setUserData({ id: uid, email: session?.user?.email });
      }
    } catch (err) {
      console.error("Error fetching user data from SQL Connect:", err);
    } finally {
      setLoading(false);
    }
  }, [uid, session]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  if (loading) {
    return <div className="loader-box">Loading...</div>;
  }

  if (!uid) {
    return <div className="loader-box">Please sign in to edit your profile.</div>;
  }

  return (
    <Container fluid>
      <div className="edit-profile">
        <Row>
          <MyProfile user={userData} onRefresh={fetchUserData} />
          <EditProfile user={userData} onRefresh={fetchUserData} isEdit={true} />
        </Row>
      </div>
    </Container>
  );
};

export default EditProfilePage;
