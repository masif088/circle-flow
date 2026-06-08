import { useAppSelector } from "@/redux/hooks";
import { TabPane } from "reactstrap";
import TrashEmailContent from "./TrashEmailContent";

const TrashContent = () => {
  const { filterWord, TrashEmail } = useAppSelector((state) => state.mailBox);
  return (
    <TabPane tabId="5">
      <div className="mail-body-wrapper">
        <ul className="simple-list">
          {TrashEmail.length > 0 ? (
            TrashEmail.filter((item) => filterWord === item.filterId).map((data, i) => (
              <li className="inbox-data" key={i}>
                <TrashEmailContent data={data} ids={i} />
              </li>
            ))
          ) : (
            <div className="p-3 d-flex justify-content-center align-content-center">
              <p>Trash Emali Empty</p>
            </div>
          )}
        </ul>
      </div>
    </TabPane>
  );
};

export default TrashContent;
