import { Href, ImagePath } from "@/constants";
import { UserProfileIconList } from "@/data/SocialApp";
import { SocialAppCallBackType } from "@/types/socialApp";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Card, Col, Input } from "reactstrap";
import NavBarMain from "./NavBarMain";

const UserProfile: React.FC<SocialAppCallBackType> = ({ callback }) => {
  const [profileImg, setProfileImg] = useState(`${ImagePath}/dashboard-11/user/7.jpg`);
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
    <Col sm="12" className="box-col-12">
      <Card className="hovercard text-center common-user-image">
        <div className="cardheader">
          <div className="user-image">
            <div className="avatar">
              <div className="common-align">
                <div>
                  <Image
                    alt="Profile Image"
                    src={profileImg}
                    className="img-fluid"
                    width={100}
                    height={100}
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
              </div>
              <ul className="share-icons">
                {UserProfileIconList.map((item, index) => (
                  <li key={index}>
                    <Link className={`social-icon bg-${item.color}`} href={Href}>
                      <i className={`fa fa-${item.icon} fa-flip`} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="info market-tabs my-2 pt-4">
          <NavBarMain callback={callback} />
        </div>
      </Card>
    </Col>
  );
};

export default UserProfile;
