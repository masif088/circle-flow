import { DefaultRoute, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { Container } from "reactstrap";
import CommonCountdown from "./CommonCountdown";

const ComingWithBgVideo = () => {
  return (
    <div className="page-wrapper compact-wrapper" id="pageWrapper">
      <Container className="p-0" fluid>
        <div className="comingsoon auth-bg-video">
          <video
            className="bgvideo-comingsoon"
            id="bgvid"
            poster={`${ImagePath}/other-images/coming-soon-bg.jpg`}
            playsInline
            autoPlay
            muted
            loop
          >
            <source src={"/assets/video/auth-bg.mp4"} type="video/mp4" />
          </video>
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
export default ComingWithBgVideo;
