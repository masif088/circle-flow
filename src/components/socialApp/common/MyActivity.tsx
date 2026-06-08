import { ActivityLogList } from "@/data/SocialApp";
import { MyActivityProp } from "@/types/socialApp";

const MyActivity: React.FC<MyActivityProp> = ({ heading }) => {
  return (
    <div className="my-activity">
      <h5 className="mb-3">{heading}</h5>
      {ActivityLogList.map((item) => (
        <p key={item.id}>
          <span>{item.icon}</span>
          {item.description}
        </p>
      ))}
    </div>
  );
};

export default MyActivity;
