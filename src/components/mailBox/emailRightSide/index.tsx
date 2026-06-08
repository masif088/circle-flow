import { useAppSelector } from "@/redux/hooks";
import { MailBoxNavContentType } from "@/types/mailBox";
import { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";
import { Card, Col, TabContent } from "reactstrap";
import AddLabelModal from "./AddLabelModal";
import ComposeEmailModal from "./composeEmailModal";
import DraftContent from "./draftContent";
import EmailHeader from "./emailHeader";
import InboxContent from "./inboxContent";
import InterviewMail from "./interviewMail";
import SentContent from "./sentContent";
import StarredContent from "./starredContent";
import TrashContent from "./trashContent";

const EmailRightSide: React.FC<MailBoxNavContentType> = ({ navId }) => {
  const { isOpenEmail } = useAppSelector((state) => state.mailBox);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading) {
      timer = setTimeout(() => {
        setIsLoading(false);
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isLoading]);

  const triggerLoading = () => {
    setIsLoading(true);
  };

  return (
    <Col xxl="9" xl="8" className="box-col-12">
      <div className="email-right-aside">
        <Card className={`email-body email-list ${isOpenEmail ? "hide" : "show"}`}>
          <ComposeEmailModal />
          <EmailHeader triggerLoading={triggerLoading} />
          <TabContent activeTab={navId} className="block-wrapper position-relative">
            <InboxContent />
            <SentContent />
            <StarredContent />
            <DraftContent />
            <TrashContent />
            <AddLabelModal />
            {isLoading && (
              <div className="loader-overlay-bg loader-overlay rounded-0">
                <OrbitProgress color={"#a3a4a3"} size="small" />
              </div>
            )}
          </TabContent>
        </Card>
        <InterviewMail />
      </div>
    </Col>
  );
};

export default EmailRightSide;
