import { useAppSelector } from "@/redux/hooks";
import { TabPane } from "reactstrap";
import InboxEmailContent from "./InboxEmailContent";

const InboxContent = () => {
  const { inboxEmail, filterWord } = useAppSelector((state) => state.mailBox);

  return (
    <TabPane tabId="1">
      <div className="mail-body-wrapper">
        <ul className="mail-header-tabs">
          {inboxEmail
            .filter((item) => filterWord === item.filterId)
            .map((data, i) => (
              <li className={`inbox-data project`} key={i}>
                <InboxEmailContent data={data} ids={i} />
              </li>
            ))}
        </ul>
      </div>
    </TabPane>
  );
};

export default InboxContent;
