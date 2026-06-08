import { useAppSelector } from "@/redux/hooks";
import { Fragment } from "react";
import { TabPane } from "reactstrap";
import StarredEmailContent from "./StarredEmailContent";

const StarredContent = () => {
  const { inboxEmail, filterWord } = useAppSelector((state) => state.mailBox);
  const starBadges = inboxEmail.filter((data) => data.star === true && 1);

  return (
    <TabPane tabId="3">
      <div className="mail-body-wrapper">
        <ul>
          {starBadges.length > 0 ? (
            inboxEmail
              .filter((item) => filterWord === item.filterId)
              .map((data, i) => (
                <Fragment key={i}>
                  {data.star && (
                    <li className="inbox-data">
                      <StarredEmailContent data={data} ids={i} />
                    </li>
                  )}
                </Fragment>
              ))
          ) : (
            <div className="p-3 d-flex justify-content-center align-content-center">
              <p>Email Not Found</p>
            </div>
          )}
        </ul>
      </div>
    </TabPane>
  );
};

export default StarredContent;
