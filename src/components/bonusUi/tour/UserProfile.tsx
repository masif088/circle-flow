import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { useRef, useState } from "react";
import { Card, CardHeader, Col, Input } from "reactstrap";

const UserProfile = () => {
  const [profileImg, setProfileImg] = useState(`${ImagePath}/dashboard-11/user/12.jpg`);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProfileImg(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancel = () => {
    setProfileImg(`${ImagePath}/forms/user2.png`);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Col sm="12">
      <Card className="hovercard text-center common-user-image">
        <CardHeader className="cardheader">
          <div className="user-image">
            <div className="avatar">
              <div className="common-align">
                <div>
                  <Image id="output" src={profileImg} alt="user" width={100} height={100} className="img-fluid step1" unoptimized />
                  <Input innerRef={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} hidden />
                  <div className="icon-wrapper" id="cancelButton" onClick={handleCancel}>
                    <i className="icofont icofont-error"></i>
                  </div>
                  <div className="icon-wrapper step2" onClick={() => fileInputRef.current?.click()}>
                    <i className="icofont icofont-pencil-alt-5"></i>
                  </div>
                </div>
                <div className="user-designation">
                  <a target="_blank" href={Href}>
                    William C. Jennings
                  </a>
                  <div className="desc">Designer</div>
                </div>
              </div>
              <div className="follow">
                <div>
                  <div className="follow-num counter">258690</div>
                  <span>Follower</span>
                </div>
                <div>
                  <div className="follow-num counter">659887</div>
                  <span>Following</span>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>
    </Col>
  );
};

export default UserProfile;
