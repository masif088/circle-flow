import { ImagePath, Send } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import Image from "next/image";
import { ChevronDown } from "react-feather";
import { Button } from "reactstrap";
import InboxOption from "./InboxOption";
import UserFooter from "./UserFooter";
import UserMailBody from "./UserMailBody";

const InterviewMailBody = () => {
  const { openEmail } = useAppSelector((state) => state.mailBox);

  return (
    <div>
      <div className="mail-body-wrapper">
        <div className="user-mail-wrapper">
          <div className="user-title">
            <div>
              <div className="rounded-border">
                {openEmail?.image && (
                  <Image
                    width={38}
                    height={38}
                    className="img-fluid"
                    src={`${ImagePath}/${openEmail?.image}`}
                    alt="user"
                    unoptimized
                  />
                )}
                {openEmail?.shortName && (
                  <div className={openEmail?.color === "success" ? "circle-success" : ""}>
                    <p className={`txt-${openEmail?.color}`}>{openEmail?.shortName}</p>
                  </div>
                )}
              </div>
              <div className="dropdown-subtitle">
                <p>{openEmail?.name}</p>
                <div className="onhover-dropdown">
                  <Button color="transparent" className="p-0 dropdown-button">
                    To me <ChevronDown />
                  </Button>
                  <div className="inbox-security onhover-show-div">
                    <p>
                      From:
                      <span>
                        {openEmail?.name} &lt; {openEmail?.shortName}3@gmail.com&gt;
                      </span>
                    </p>
                    <p>
                      to: <span>donut.horry@gmail.com</span>
                    </p>
                    <p>
                      reply-to:<span>&lt;{openEmail?.shortName}3@gmail.com&gt;</span>
                    </p>
                    <p>
                      date: <span>Jun 13, 2024, {openEmail?.time}</span>
                    </p>
                    <p>
                      subject: <span>{openEmail?.subMessage}</span>
                    </p>
                    <p>
                      security: <span>standard encryption (TLS)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <InboxOption />
          </div>
          <UserMailBody />
          <UserFooter />
          <div className="send-btn">
            <Button color="primary">
              {Send}
              <i className="fa fa-paper-plane" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewMailBody;
