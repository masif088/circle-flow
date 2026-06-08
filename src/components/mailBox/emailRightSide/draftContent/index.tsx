import { DraftEmailData } from "@/data/MailBox";
import { useAppSelector } from "@/redux/hooks";
import { TabPane } from "reactstrap";
import DraftEmailContent from "./DraftEmailContent";

const DraftContent = () => {
  const { filterWord } = useAppSelector((state) => state.mailBox);

  return (
    <TabPane tabId="4">
      <div className="mail-body-wrapper">
        <ul>
          {DraftEmailData.filter((item) => filterWord === item.filterId).map((data, i) => (
            <li className="inbox-data" key={i}>
              <DraftEmailContent data={data} ids={i} />
            </li>
          ))}
        </ul>
      </div>
    </TabPane>
  );
};

export default DraftContent;
