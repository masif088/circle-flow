import { ImagePath } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addToFavorites,
  handleEnvelope,
  handleInterview,
  removeItems,
  setOpenEmail,
} from "@/redux/reducers/MailBoxSlice";
import { CommonDataType } from "@/types/mailBox";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Badge, Input, Label } from "reactstrap";

const InboxEmailContent: React.FC<CommonDataType> = ({ data, ids }) => {
  const { faIcon } = useAppSelector((state) => state.mailBox);
  const dispatch = useAppDispatch();
  const handleValue = () => {
    dispatch(handleInterview(true));
    dispatch(setOpenEmail(data));
  };
  const handleRemoveEmail = (id: number) => {
    dispatch(removeItems(id));
  };

  return (
    <>
      <div className="inbox-user">
        <div className="form-check form-check-inline m-0">
          <Input className={`checkbox-${data.color}`} name="emailCheckbox" id={`emailCheckbox${ids}`} type="checkbox" />
          <Label check for={`emailCheckbox${ids}`} />
        </div>
        <div onClick={() => dispatch(addToFavorites(data))}>
          <SvgIcon className={`important-mail ${data.star ? "active" : ""}`} iconId="fill-star" />
        </div>
        <div className="rounded-border">
          {data.image && <Image width={38} height={38} src={`${ImagePath}/${data.image}`} alt="user" unoptimized />}
          {data.shortName && (
            <div className={data.color === "success" ? "circle-success" : ""}>
              <p className={`txt-${data.color}`}>{data.shortName}</p>
            </div>
          )}
        </div>
        <p>{data.name}</p>
      </div>
      <div className="inbox-message">
        <div className="email-data" onClick={handleValue}>
          <span>
            {data.message}
            <span>{data.subMessage}</span>
          </span>
          <div className="inbox-width d-flex gap-2 justify-content-start">
            {data.badge &&
              data.badge.map((item, i) => (
                <Badge
                  color=""
                  className={`m-0 badge-width badge-light-${item.color} txt-${
                    item.color === "light" ? "light-dark" : item.color
                  }`}
                  key={i}
                >
                  {item.title}
                </Badge>
              ))}
          </div>
        </div>
        <div className="email-timing">
          <span>{data.time}</span>
        </div>
        <div className="email-options">
          <i
            className={`fa fa-envelope-o envelope-1 ${!faIcon ? "show" : "hide"}`}
            onClick={() => dispatch(handleEnvelope(true))}
          />
          <i
            className={`fa fa-envelope-open-o envelope-2 ${faIcon ? "show" : "hide"}`}
            onClick={() => dispatch(handleEnvelope(false))}
          />
          <i className="fa fa-trash-o trash-3" onClick={() => handleRemoveEmail(data.id)} />
        </div>
      </div>
    </>
  );
};

export default InboxEmailContent;
