import { ImagePath } from "@/constants";
import { ActivityUpdate, TodayScheduleComType } from "@/types/dashboard";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";

const TodayScheduleCom: React.FC<TodayScheduleComType> = ({ data }) => {
  return (
    <ul className="activity-update">
      {data &&
        data.map((item: ActivityUpdate) => (
          <li key={item.id}>
            <div className={`d-flex align-items-center b-l-${item.color}`}>
              <div className="left-schedule">
                <span>{item.title}</span>
                <div className="common-f-start">
                  <div className="customers">
                    <ul>
                      {item.images.map((imgSrc, index) => (
                        <li className="d-inline-block" key={index}>
                          <Image
                            className="img-40 rounded-circle"
                            src={`${ImagePath}/${imgSrc}`}
                            alt="user"
                            width={40}
                            height={40}
                            unoptimized
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="c-o-light schedule-name">{item.location}</span>
                </div>
              </div>
              <div className="right-schedule">
                <SvgIcon iconId="clock" className="fill-icon fill-success" />
                <span className="c-o-light">{item.time}</span>
              </div>
            </div>
          </li>
        ))}
    </ul>
  );
};
export default TodayScheduleCom;
