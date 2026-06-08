import { Card } from "reactstrap";
import InterviewMailHeader from "./InterviewMailHeader";
import InterviewMailBody from "./InterviewMailBody";
import { useAppSelector } from "@/redux/hooks";

const InterviewMail = () => {
  const { isOpenEmail } = useAppSelector((state) => state.mailBox);

  return (
    <Card className={`email-body email-read ${isOpenEmail ? "show" : "hide"}`}>
      <InterviewMailHeader />
      <InterviewMailBody />
    </Card>
  );
};

export default InterviewMail;
