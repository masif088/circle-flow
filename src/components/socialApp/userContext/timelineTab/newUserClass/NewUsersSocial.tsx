import { ELANAHeading, ImagePath } from "@/constants";
import Image from "next/image";
import { MoreVertical } from "react-feather";

const NewUsersSocial = () => {
  return (
    <div className="new-users-social">
      <div className="d-flex">
        <Image
          className="rounded-circle image-radius m-r-15"
          src={`${ImagePath}/user/1.jpg`}
          alt="user121"
          width={50}
          height={60}
          unoptimized
        />
        <div className="flex-grow-1">
          <h6>{ELANAHeading}</h6>
          <p className="c-o-light">January, 12,2024</p>
        </div>
        <span className="pull-right mt-0">
          <MoreVertical />
        </span>
      </div>
    </div>
  );
};

export default NewUsersSocial;
