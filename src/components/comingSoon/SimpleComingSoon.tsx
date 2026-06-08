import { DefaultRoute, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import CommonCountdown from "./CommonCountdown";

const SimpleComingSoon = () => {
  return (
    <div className="comingsoon basic-comingsoon">
      <div className="comingsoon-inner text-center">
        <Link href={DefaultRoute}>
          <Image
            className="for-light"
            src={`${ImagePath}/other-images/logo-login.png`}
            alt="logo"
            width={65}
            height={65}
            unoptimized
          />
          <Image
            className="for-dark"
            src={`${ImagePath}/other-images/logo-light.png`}
            alt="logo"
            width={65}
            height={65}
            unoptimized
          />
        </Link>
        <h5>{"WE ARE COMING SOON"}</h5>
        <div className="countdown" id="clock-arrival">
          <CommonCountdown />
        </div>
      </div>
    </div>
  );
};
export default SimpleComingSoon;
