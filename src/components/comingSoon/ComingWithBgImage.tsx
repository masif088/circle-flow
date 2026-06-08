import { DefaultRoute, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { Container } from "reactstrap";
import CommonCountdown from "./CommonCountdown";

const ComingWithBgImage = () => {
  return (
    <div className="page-wrapper compact-wrapper" id="pageWrapper">
      <Container fluid className="p-0 m-0">
        <div className="comingsoon comingsoon-bgimg">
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
            <div className="countdown" id="clockdiv">
              <CommonCountdown />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
export default ComingWithBgImage;
