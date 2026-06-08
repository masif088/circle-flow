import { ImagePath } from "@/constants";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";

const NotificationTwo = () => {
  return (
    <li className="d-flex">
      <div className="activity-dot-warning"></div>
      <div className="w-100 ms-3">
        <h6 className="f-w-400">Megan Elmore</h6>
        <span className="date-time">
          Adding a new event with attachments - 03:45 PM
          <span className="activity-profile">
            <Image
              className="img-fluid"
              src={`${ImagePath}/user/common-user/5.png`}
              alt="user"
              width={26}
              height={26}
              unoptimized
            />
            <span>Esther Howard</span>
          </span>
        </span>
        <div className="mt-3">
          <div className="common-flex">
            <div className="upload-doc">
              <div className="d-flex">
                <SvgIcon iconId="pdf-file" />
                <div>
                  <p className="mb-0">Cuba Documentation</p>
                  <p className="mb-0 c-o-light">678 KB</p>
                </div>
              </div>
            </div>
            <div className="upload-doc">
              <div className="d-flex">
                <SvgIcon iconId="doc-file" />
                <div>
                  <p className="mb-0">Web Template</p>
                  <p className="mb-0 c-o-light">2.4 MB</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};
export default NotificationTwo;
