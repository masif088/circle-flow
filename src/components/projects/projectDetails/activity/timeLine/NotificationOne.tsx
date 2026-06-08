import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";

const NotificationOne = () => {
  return (
    <li className="d-flex">
      <div className="activity-dot-primary"></div>
      <div className="w-100 ms-3">
        <h6 className="f-w-400">
          New order<Link href={Href}>&nbsp;#109876&nbsp;</Link>is placed for Works how of marketing and make new product
          launch
        </h6>
        <span className="date-time">
          At 2:20 PM by
          <span className="activity-profile">
            <Image
              className="img-fluid"
              src={`${ImagePath}/user/common-user/3.png`}
              alt="user"
              width={26}
              height={26}
              unoptimized
            />
            <span>Mili Pais</span>
          </span>
        </span>
        <div className="mt-3">
          <span>
            Conduct Market Research: Start by researching your target market and understanding their needs, preferences,
            and behaviors. This will help you develop a product that meets their needs and has a strong market demand.
            Develop a Marketing Plan: Once you have a product idea, develop a marketing plan that outlines your target
            audience, messaging, and marketing channels. Consider using a mix of traditional and digital marketing
            tactics to reach your target audience.
          </span>
        </div>
      </div>
    </li>
  );
};
export default NotificationOne;
