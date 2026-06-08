import { Href, ImagePath, WadeWarren } from "@/constants";
import { ProfileHeaderItems } from "@/data/layout/Header";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { LogIn } from "react-feather";

const Profile = () => {
  const { data: session } = useSession();
  const logOutUser = () => {
    signOut();
  };

  return (
    <li className="profile-nav onhover-dropdown pe-0 py-0">
      <div className="d-flex profile-media">
        <div className="profile-media-img">
          <Image
            className="b-r-10"
            src={session?.user?.image || `${ImagePath}/dashboard/profile.png`}
            width={35}
            height={35}
            alt="profile"
            unoptimized
          />
        </div>
        <div className="flex-grow-1">
          <span>{session?.user?.name || "User"}</span>
          <p className="mb-0">
            {(session?.user as any)?.role || "Non Role"} <i className="middle fa fa-angle-down"></i>
          </p>
        </div>
      </div>

      <ul className="profile-dropdown onhover-show-div">
        {ProfileHeaderItems.map((item) => {
          let link = item.link;
          if (item.text === "Settings") {
            link = "/users/user_profile/edit";
          }
          return (
            <li key={item.id}>
              <Link href={link}>
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </Link>
            </li>
          );
        })}
        <li onClick={logOutUser}>
          <Link href={Href}>
            <span>
              <LogIn />
            </span>
            <span>Log out</span>
          </Link>
        </li>
      </ul>
    </li>
  );
};

export default Profile;
