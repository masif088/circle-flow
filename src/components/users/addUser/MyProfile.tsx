import "@/lib/firebase";
import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button, Card, CardBody, CardHeader, Col, Form, FormGroup, Input, Label } from "reactstrap";
import { updateUser } from "@dataconnect/generated";
import { toast } from "react-toastify";

interface MyProfileProps {
  user?: any;
  onRefresh?: () => void;
}

const MyProfile = ({ user, onRefresh }: MyProfileProps) => {
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (user?.aboutMe) {
      setBio(user.aboutMe);
    }
  }, [user]);

  const handleSaveBio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    try {
      await updateUser({
        id: user.id,
        email: user.email || "",
        username: user.username || user.email?.split("@")[0] || "user",
        aboutMe: bio,
      });
      toast.success("Bio updated successfully!");
      if (onRefresh) onRefresh();
    } catch (err: any) {
      console.error("Error updating bio:", err);
      toast.error(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <Col xl="4">
      <Card>
        <CardHeader>
          <h5 className="card-title">My Profile</h5>
          <div className="card-options">
            <a className="card-options-collapse" href={Href} data-bs-toggle="card-collapse">
              <i className="fe fe-chevron-up"></i>
            </a>
            <a className="card-options-remove" href={Href} data-bs-toggle="card-remove">
              <i className="fe fe-x"></i>
            </a>
          </div>
        </CardHeader>
        <CardBody>
          <Form className="custom-input" onSubmit={handleSaveBio}>
            <div className="row mb-2">
              <div className="profile-title">
                <div className="d-flex">
                  <Image
                    className="img-70 rounded-circle"
                    alt="user"
                    src={user?.profileImg || `${ImagePath}/user/7.jpg`}
                    width={70}
                    height={70}
                    unoptimized
                  />
                  <div className="flex-grow-1">
                    <h5 className="mb-1">{user?.name || user?.username || "USER"}</h5>
                    <p>{user?.role || "DESIGNER"}</p>
                  </div>
                </div>
              </div>
            </div>

            <FormGroup className="mb-3">
              <Label tag="h6">Bio</Label>
              <Input
                type="textarea"
                rows={5}
                placeholder="Write something about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </FormGroup>

            <FormGroup className="mb-3">
              <Label>Email Address</Label>
              <Input type="email" placeholder="your-email@domain.com" value={user?.email || ""} disabled />
            </FormGroup>

            <FormGroup className="mb-3">
              <Label>Password</Label>
              <Input type="password" value="********" disabled />
            </FormGroup>

            <div className="form-footer">
              <Button color="primary" block type="submit">
                Save Bio
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MyProfile;
