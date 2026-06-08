import { Card, Col } from "reactstrap";
import RightGroupChatHeader from "./RightGroupChatHeader";
import RighGroupChat from "./RightGroupChat";

const UserGroupChat = () => {
  return (
    <Col xxl="9" xl="8" md="7" className="box-col-7 xl-60">
      <Card className="right-sidebar-chat">
        <RightGroupChatHeader />
        <RighGroupChat />
      </Card>
    </Col>
  );
};

export default UserGroupChat;
