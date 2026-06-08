import { Href, ImagePath } from "@/constants";
import { LessonsList } from "@/data/dashboard/Onlinecourse";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import { lessonCommonOption } from "./CommonLessonChart";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ActiveCourses = () => {
  return (
    <Col xxl="3" md="5" className="col-ed-6 box-col-5">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Active Courses</h5>
            <div className="card-header-right-icon">
              <a className="link-only" href={Href} target="_blank">
                View All<i data-feather="arrow-right"></i>
              </a>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="lessons-lists">
            {LessonsList.map((lesson) => (
              <li key={lesson.id}>
                <Image src={`${ImagePath}/${lesson.image}`} alt={lesson.title} width={40} height={40} unoptimized />
                <div>
                  <h6 className="f-14 f-w-400 mb-0">{lesson.title}</h6>
                  <span className="f-light">{lesson.subtitle}</span>
                </div>
                <div className="lesson-wrap ms-auto">
                  <div>
                    <ReactApexChart
                      options={lessonCommonOption(lesson.chart)}
                      series={lesson.chart.lessonYseries}
                      type="donut"
                      height={47}
                      width={47}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ActiveCourses;
