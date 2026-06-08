import { ImagePath } from "@/constants";
import { FlowchartImages } from "@/data/Projects";
import Image from "next/image";

const NotificationThree = () => {
  return (
    <li className="d-flex">
      <div className="activity-dot-primary"></div>
      <div className="w-100 ms-3">
        <h6 className="f-w-400">Five new flowchart ideas have been incorporated.</h6>
        <span className="date-time">
          at 4:23 PM by
          <span className="activity-profile">
            <Image
              className="img-fluid"
              src={`${ImagePath}/user/common-user/7.png`}
              alt="user"
              width={26}
              height={26}
              unoptimized
            />
            <span>Leslie Alexander</span>
          </span>
        </span>
        <div className="mt-3">
          <div className="flowchart-wrapper">
            {FlowchartImages.map((image, index) => (
              <div key={index}>
                <div className="flowchart-img">
                  <Image
                    className={image.className}
                    src={`${ImagePath}/${image.src}`}
                    alt={image.alt}
                    width={100}
                    height={100}
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
};
export default NotificationThree;
