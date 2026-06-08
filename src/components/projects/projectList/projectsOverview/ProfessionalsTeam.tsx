import { ImagePath } from "@/constants";
import { ProfessionalsTeamData } from "@/data/Projects";
import Image from "next/image";
import { Col, UncontrolledTooltip } from "reactstrap";

const ProfessionalsTeam = () => {
  return (
    <Col xxl="3" sm="6" className="box-col-6">
      <div className="main-card-box bg-10-success h-100">
        <div className="p-20 common-space">
          <div>
            <h5>56</h5>
            <span className="c-o-light">Professionals Team</span>
          </div>
          <div className="project-right-icon bg-10-success">
            <i className="fa fa-user fa-fade txt-success"></i>
          </div>
        </div>
        <div className="p-20">
          <h6 className="mb-sm-3 mb-2">View Team Members</h6>
          <ul className="common-f-start">
            {ProfessionalsTeamData.map((img, imgItemIndex) =>
              img.path ? (
                <li key={imgItemIndex}>
                  <Image
                    className="common-circle"
                    src={`${ImagePath}/${img.path}`}
                    alt="user"
                    id={`ProfessionalsTeam-${imgItemIndex}`}
                    width={40}
                    height={40}
                    unoptimized
                  />
                  <UncontrolledTooltip target={`ProfessionalsTeam-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                </li>
              ) : (
                <li key={imgItemIndex}>
                  <div className={`common-circle bg-lighter-${img.color}`} id={`ProfessionalsTeam-${imgItemIndex}`}>
                    {img.label}
                  </div>
                  <UncontrolledTooltip target={`ProfessionalsTeam-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </Col>
  );
};
export default ProfessionalsTeam;
