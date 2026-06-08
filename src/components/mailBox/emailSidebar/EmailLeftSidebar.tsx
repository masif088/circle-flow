import { ComposeEmail } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setComposeEmail } from "@/redux/reducers/MailBoxSlice";
import { MailBoxNavType } from "@/types/mailBox";
import { Button, Card, CardBody } from "reactstrap";
import EmailNavMenu from "./EmailNavMenu";

const EmailLeftSidebar: React.FC<MailBoxNavType> = ({ navId, setNavId }) => {
  const { composeEmail } = useAppSelector((state) => state.mailBox);
  const dispatch = useAppDispatch();

  return (
    <div className="email-left-aside">
      <Card>
        <CardBody>
          <div className="email-app-sidebar">
            <Button color="primary" className="emailbox" onClick={() => dispatch(setComposeEmail(!composeEmail))}>
              <i className="fa fa-plus" />
              {ComposeEmail}
            </Button>
            <EmailNavMenu navId={navId} setNavId={setNavId} />
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default EmailLeftSidebar;
