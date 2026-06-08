"use client";
import EditProfile from "@/components/users/addUser/EditProfile";
import MyProfile from "@/components/users/addUser/MyProfile";
import React, { useCallback, useEffect, useState, Suspense } from "react";
import { Container, Row } from "reactstrap";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { getUserById } from "@dataconnect/generated";

const AddUserContent = () => {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const targetId = searchParams.get("id"); // User ID to edit, or null for Add User mode

  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [generatedId, setGeneratedId] = useState("");

  useEffect(() => {
    if (!targetId) {
      setGeneratedId(crypto.randomUUID());
      setUserData(null);
    }
  }, [targetId]);

  const fetchUserData = useCallback(async () => {
    if (!targetId) return;
    setLoading(true);
    try {
      const res = await getUserById({ id: targetId }, { fetchPolicy: "SERVER_ONLY" });
      if (res.data?.user) {
        setUserData(res.data.user);
      } else {
        const loggedInUid = (session?.user as any)?.id;
        if (targetId === loggedInUid) {
          setUserData({ id: loggedInUid, email: session?.user?.email });
        }
      }
    } catch (err) {
      console.error("Error fetching user data from SQL Connect:", err);
    } finally {
      setLoading(false);
    }
  }, [targetId, session]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  if (loading) {
    return <div className="loader-box">Loading...</div>;
  }

  const isEditMode = !!targetId;

  return (
    <Container fluid>
      <div className="edit-profile">
        <Row>
          {isEditMode ? (
            <>
              <MyProfile user={userData} onRefresh={fetchUserData} />
              <EditProfile user={userData} onRefresh={fetchUserData} isEdit={true} />
            </>
          ) : (
            <EditProfile
              user={{ id: generatedId, email: "", username: "" }}
              onRefresh={() => {}}
              isEdit={false}
            />
          )}
        </Row>
      </div>
    </Container>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div className="loader-box">Loading...</div>}>
      <AddUserContent />
    </Suspense>
  );
};

export default Page;
