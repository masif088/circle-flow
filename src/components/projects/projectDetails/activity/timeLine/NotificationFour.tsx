import { ImagePath } from "@/constants";
import { NotificationFourImages } from "@/data/Projects";
import Image from "next/image";
import { UncontrolledTooltip } from "reactstrap";

const NotificationFour = () => {
  return (
    <li className="d-flex">
      <div className="activity-dot-warning"></div>
      <div className="w-26 ms-3">
        <h6 className="f-w-400">
          Any kind of collaborative endeavour might have a theme. Use the theme to pass along data so that your team can
          understand it and contribute to the project.
        </h6>
        <span className="date-time">
          At 6:23 PM by
          <span className="activity-profile">
            <Image
              className="img-fluid"
              src={`${ImagePath}/user/common-user/1.png`}
              alt="user"
              width={26}
              height={26}
              unoptimized
            />
            <span>Guy Hawkins</span>
          </span>
        </span>
        <div className="mt-3">
          <div className="project-teammate">
            <ul className="common-f-start">
              {NotificationFourImages.map((img, imgItemIndex) =>
                img.path ? (
                  <li key={imgItemIndex}>
                    <Image
                      className="rounded-circle"
                      src={`${ImagePath}/${img.path}`}
                      alt="user"
                      id={`img-${imgItemIndex}`}
                      width={32}
                      height={32}
                      unoptimized
                    />
                    <UncontrolledTooltip target={`img-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                  </li>
                ) : (
                  <li key={imgItemIndex}>
                    <div className={`common-circle bg-lighter-${img.color}`} id={`label-${imgItemIndex}`}>
                      {img.label}
                    </div>
                    <UncontrolledTooltip target={`label-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
};
export default NotificationFour;
