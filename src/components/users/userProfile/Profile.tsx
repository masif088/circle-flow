import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Card, Col, Input } from "reactstrap";
import { updateUser } from "@dataconnect/generated";

interface ProfileProps {
  user?: any;
  onRefresh?: () => void;
}

const Profile = ({ user, onRefresh }: ProfileProps) => {
  const [profileImg, setProfileImg] = useState(`${ImagePath}/dashboard-11/user/12.jpg`);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user?.profileImg) {
      setProfileImg(user.profileImg);
    }
  }, [user]);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (event.target?.result) {
          const imgBase64 = event.target.result as string;
          setProfileImg(imgBase64);
          if (user?.id) {
            try {
              await updateUser({ id: user.id, profileImg: imgBase64 });
              if (onRefresh) onRefresh();
            } catch (err) {
              console.error("Failed to update profile image:", err);
            }
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancel = async () => {
    const defaultImg = `${ImagePath}/forms/user2.png`;
    setProfileImg(defaultImg);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (user?.id) {
      try {
        await updateUser({ id: user.id, profileImg: defaultImg });
        if (onRefresh) onRefresh();
      } catch (err) {
        console.error("Failed to reset profile image:", err);
      }
    }
  };

  return (
    <Col sm="12">
      <Card className="hovercard text-center common-user-image">
        <div className="cardheader">
          <div className="user-image">
            <div className="avatar">
              <div className="common-align">
                <div>
                  <Image
                    id="output"
                    src={profileImg}
                    alt="user"
                    width={100}
                    height={100}
                    className="img-fluid"
                    unoptimized
                  />
                  <Input innerRef={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} hidden />
                  <div className="icon-wrapper" id="cancelButton" onClick={handleCancel}>
                    <i className="icofont icofont-error"></i>
                  </div>
                  <div className="icon-wrapper" onClick={() => fileInputRef.current?.click()}>
                    <i className="icofont icofont-pencil-alt-5"></i>
                  </div>
                </div>
                <div className="user-designation">
                  <Link href="/users/user_profile/edit">
                    <h5>{user?.name || user?.username || "User"}</h5>
                  </Link>
                  <div className="desc">{user?.role || "Consumer"}</div>
                  <Link className="btn btn-xs btn-primary mt-2 px-3 py-1" href="/users/user_profile/edit" style={{ borderRadius: "5px" }}>
                    <i className="fa fa-edit me-1"></i> Edit Profile
                  </Link>
                </div>
              </div>
              <div className="follow">
                <div>
                  <div className="follow-num counter">{user?.followers || "258690"}</div>
                  <span>Follower</span>
                </div>
                <div>
                  <div className="follow-num counter">{user?.following || "659887"}</div>
                  <span>Following</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Col>
  );
};

export default Profile;
