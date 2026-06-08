import { ImagePath } from "@/constants";
import Image from "next/image";

const HeaderProfile = () => {
  return (
    <div className="common-flex align-items-center">
      <div className="media-size-email">
        <Image
          className="rounded-circle"
          src={`${ImagePath}/user/user.png`}
          alt="Image"
          width={50}
          height={50}
          unoptimized
        />
      </div>
      <div className="flex-grow-1">
        <h6>WILLIAM C. JENNINGS</h6>
        <p>william@jourrapide.com</p>
      </div>
    </div>
  );
};

export default HeaderProfile;
