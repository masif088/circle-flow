import { ImagePath } from "@/constants";
import { HoverMeetupData } from "@/data/bonusUi/Timeline";
import Image from "next/image";
import { Label } from "reactstrap";

const HoverMeetup = () => {
  return (
    <li className="timeline-event">
      <Label className="timeline-event-icon" />
      <div className="timeline-event-wrapper">
        <p className="timeline-thumbnail">{"December 2024 - Meetup"}</p>
        <h5>{"US Meeting"}</h5>
        <div className="f-light">
          {"2209 Leverton Cove RoadSpringfield, MA 01109"}
          <div className="designer-details">
            {HoverMeetupData.map((data) => (
              <div className="designer-profile" key={data.id}>
                <div className="designer-wrap">
                  <Image
                    className="designer-img"
                    src={`${ImagePath}/avtar/${data.image}`}
                    alt="profile"
                    width={50}
                    height={50}
                    unoptimized
                  />
                  <div className="designer-content">
                    <h6>{data.name}</h6>
                    <p>{data.number}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
};
export default HoverMeetup;
