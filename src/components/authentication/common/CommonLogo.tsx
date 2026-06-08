import { DefaultRoute, ImagePath } from "@/constants";
import { LoginFormProp } from "@/types/authentication";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CommonLogo: React.FC<LoginFormProp> = ({ logoClass }) => {
  return (
    <Link className={`logo ${logoClass ? logoClass : ""}`} href={DefaultRoute}>
      <Image
        className="img-fluid for-light"
        src={`${ImagePath}/logo/logo.png`}
        alt="loginpage"
        width={100}
        height={100}
        unoptimized
      />
      <Image
        className="img-fluid for-dark"
        src={`${ImagePath}/logo/logo_dark.png`}
        alt="loginpage"
        width={100}
        height={100}
        unoptimized
      />
    </Link>
  );
};
export default CommonLogo;
