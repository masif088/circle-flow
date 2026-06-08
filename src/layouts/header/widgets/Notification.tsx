import { Notitications } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { removeNotification } from "@/redux/reducers/layouts/layoutSlice";
import { NotificationArrayType } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";
import { Badge, Button } from "reactstrap";

const Notification = () => {
  const dispatch = useAppDispatch();
  const notification = useAppSelector((store) => store.layout.notificationsData);

  return (
    <li className="onhover-dropdown">
      <div className="notification-box">
        <SvgIcon iconId="notification" />
        <Badge color="success" className="rounded-pill">
          {notification.length}
        </Badge>
      </div>
      <div className="onhover-show-div notification-dropdown">
        <h6 className="f-18 mb-0 dropdown-title">{Notitications}</h6>
        <ul>
          {notification.length !== 0 ? (
            notification.map((notification: NotificationArrayType) => (
              <li
                key={notification.id}
                className={`b-l-${notification.color} border-4 toast default-show-toast align-items-center text-light border-0 fade show`}
              >
                <div className="d-flex justify-content-between">
                  <div className="toast-body">
                    <p>{notification.text}</p>
                  </div>
                  <Button
                    color="transparent"
                    className="btn-close btn-close-white me-2 m-auto p-1"
                    onClick={() => dispatch(removeNotification(notification.id))}
                  ></Button>
                </div>
              </li>
            ))
          ) : (
            <div className="text-center">There are no notifications.</div>
          )}
        </ul>
      </div>
    </li>
  );
};

export default Notification;
