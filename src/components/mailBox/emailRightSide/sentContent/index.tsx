import { SentEmailData } from "@/data/MailBox";
import { useAppSelector } from "@/redux/hooks";
import { TabPane } from "reactstrap";
import SentEmailContent from "./SentEmailContent";

const SentContent = () => {
  const { filterWord } = useAppSelector((state) => state.mailBox);
  return (
    <TabPane tabId="2">
      <div className="mail-body-wrapper">
        <ul>
          {SentEmailData.filter((item) => filterWord === item.filterId).map((data, i) => (
            <li className="inbox-data" key={i}>
              <SentEmailContent data={data} ids={i} />
            </li>
          ))}
        </ul>
      </div>
    </TabPane>
  );
};

export default SentContent;
