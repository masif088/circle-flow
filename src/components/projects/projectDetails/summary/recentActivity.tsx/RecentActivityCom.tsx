import { ActivityUpdate, RecentActivityComProps } from "@/types/projects";
import SvgIcon from "@/utils/SvgIcon";

const RecentActivityCom: React.FC<RecentActivityComProps> = ({ data }) => {
  return (
    <ul className="activity-update">
      {data &&
        data.map((activity: ActivityUpdate) => (
          <li key={activity.id} className="d-flex align-items-center">
            <div className="flex-grow-1">
              <h6>{activity.title}</h6>
              <span>
                By <a href={activity.authorLink}>{activity.author}</a>
              </span>
            </div>
            <div className="flex-shrink-0">
              <p className="mb-0">{activity.timeAgo}</p>
              <SvgIcon className="fill-icon" iconId={activity.icon} />
              <span>{activity.duration}</span>
            </div>
          </li>
        ))}
    </ul>
  );
};
export default RecentActivityCom;
