import { Href, ImagePath } from "@/constants";
import { CustomScrollspyItem, NestedScrollspy, ScrollspyItem, ScrollspySection } from "@/types/bonusUi";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Button, Col, Progress, Row } from "reactstrap";

export const CardHeaderData = {
  NavbarScrollspy: {
    title: "Navbar Scrollspy",
    subTitle: `Add <code>data-bs-spy="scroll" </code>and <code>data-bs-target="#navId" </code>where navId is the unique id of the associated navigation. Scroll the area below the navbar and watch the active class change.`,
  },
  NestedScrollspy: {
    title: "Nested Scrollspy",
    subTitle: `Scrollspy also works with nested <code>navs</code> if a nested <code>nav </code>is <code>active</code>, it's parents will also be <code>active</code>. Scroll the area next to the navbar and watch the active class change.`,
  },
  ListGroupScrollSpy: {
    title: "List Group Scrollspy",
    subTitle: `Scrollspy also works with <code>list-groups</code>. Scroll the area next to the list group and watch the active class change.`,
  },
  CustomScrollSpy: {
    title: "Custom Scrollspy",
    subTitle: `add <code>data-bs-spy="scroll" </code>and <code>data-bs-target="#navId" </code> where navId is the unique id of the associated navigation.`,
  },
};

export const NavSectionItem: ScrollspySection[] = [
  {
    id: "scrollspyHeading1",
    title: "Section 1",
    content:
      "For the scrollspy page, this is some placeholder content. Take note of the highlighted navigation link at the bottom of the page as you scroll down. It appears again and again in the component example. To highlight the scrolling and highlighting, we're going to keep adding more sample copy here.",
  },
  {
    id: "scrollspyHeading2",
    title: "Section 2",
    content:
      "The content that appears here is a placeholder for the scrollspy page. The relevant navigation link is highlighted as you scroll down the page. The component example contains repetitions of it. In order to highlight the scrolling and highlighting, we will continue to add more sample copy here.",
  },
  {
    id: "dropdown",
    title: "Dropdown",
    dropdown: true,
    children: [
      {
        id: "scrollspyHeading3",
        title: "Section 3",
        content:
          "This is some stuff that is meant to be on the scrollspy page. Keep in mind that the relevant navigation link is highlighted as you scroll down the page. The component example uses it repeatedly. Here, we continue to add sample copy to highlight the scrolling and highlighting.",
      },
      {
        id: "scrollspyHeading4",
        title: "Section 4",
        content:
          "This content is a stand-in for the scrollspy page. You'll notice that the relevant navigation link is highlighted as you scroll down the page. It appears again in the component example. Here, we'll continue to add sample copy to highlight the scrolling and highlighting.",
      },
      {
        id: "scrollspyHeading5",
        title: "Section 5",
        content:
          "For the scrollspy page, this is some placeholder content. Take note of the highlighted navigation link at the bottom of the page as you scroll down. It appears again and again in the component example. To highlight the scrolling and highlighting, we're going to keep adding more sample copy here.",
      },
    ],
    content: "",
  },
];

export const NestedScrollspyItem: NestedScrollspy[] = [
  {
    id: "item-1",
    title: "Experience",
    icon: "experience-scrollspy",
    content:
      "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting. Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues.",
    children: [
      {
        id: "item-1-1",
        title: "Web Development",
        content:
          "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues. Try out several setups and see how the clear navigation signals that scrollspy offers improves user experience. On the other hand, you should be cautious when working with intricate layouts or scrollspy targets that overlap. Although the plugin makes an effort to choose the most pertinent aspect, there may occasionally be conflicts when there are several targets vying for the plugin's attention at once. You may take full advantage of scrollspy and improve the usability of your online application by anticipating problems and streamlining your page structure.",
      },
      {
        id: "item-1-2",
        title: "Cyber Security",
        content:
          "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues. It's important to remember that even while the JavaScript plugin uses visibility to determine which element is most relevant, having numerous scrollspy targets visible at once may cause confusion or unexpected behavior. In order to maximize usability and prevent any potential problems, it is therefore advised that you carefully organize your information when using scrollspy, making sure that sections are clearly distinguished from one another.In summary, Scrollspy is an effective solution that improves user engagement and navigation, giving visitors to your website a smooth surfing experience. You may improve the usability and interactivity of your web pages and make them easier to navigate by making proper use of its capabilities.",
      },
    ],
  },
  {
    id: "item-2",
    title: "Get in Touch",
    icon: "contact-us",
    content:
      "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues. When using scrollspy, it's important to remember best practices, particularly with regard to the arrangement and labelling of your page elements. The combination of well-placed scrollable targets and comprehensible HTML code guarantees optimal functionality and accessibility for all users.In summary, Scrollspy is an effective solution that improves user engagement and navigation, giving visitors to your website a smooth surfing experience. You may improve the usability and interactivity of your web pages and make them easier to navigate by making proper use of its capabilities.",
  },
  {
    id: "item-3",
    title: "Projects",
    icon: "project-info",
    content:
      "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues.",
    children: [
      {
        id: "item-3-1",
        title: "Group Projects",
        content:
          "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues. When using scrollspy, it's important to remember best practices, particularly with regard to the arrangement and labelling of your page elements. The combination of well-placed scrollable targets and comprehensible HTML code guarantees optimal functionality and accessibility for all users.In summary, Scrollspy is an effective solution that improves user engagement and navigation, giving visitors to your website a smooth surfing experience. You may improve the usability and interactivity of your web pages and make them easier to navigate by making proper use of its capabilities.",
      },
      {
        id: "item-3-2",
        title: "Individual Projects",
        content:
          "This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It's repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.Keep in mind that the JavaScript plugin tries to pick the right element among all that may be visible. Multiple visible scrollspy targets at the same time may cause some issues. When using scrollspy, it's important to remember best practices, particularly with regard to the arrangement and labelling of your page elements. The combination of well-placed scrollable targets and comprehensible HTML code guarantees optimal functionality and accessibility for all users.In summary, Scrollspy is an effective solution that improves user engagement and navigation by dynamically updating the navigation based on scroll position, especially useful for lengthy single-page websites and documentation pages.",
      },
    ],
  },
];

export const ListGroupScrollspyItem: ScrollspyItem[] = [
  {
    id: "list-item-1",
    title: "Item 1",
    content:
      "This content is a stand-in for the scrollspy page. You'll notice that the relevant navigation link is highlighted as you scroll down the page. It appears again in the component example. Here, we'll continue to add sample copy to highlight the scrolling and highlighting.",
  },
  {
    id: "list-item-2",
    title: "Item 2",
    content:
      "For the scrollspy page, this is some placeholder content. Take note of the highlighted navigation link at the bottom of the page as you scroll down. It appears again and again in the component example. To highlight the scrolling and highlighting, we're going to keep adding more sample copy here.",
  },
  {
    id: "list-item-3",
    title: "Item 3",
    content:
      "The content that appears here is a placeholder for the scrollspy page. The relevant navigation link is highlighted as you scroll down the page. The component example contains repetitions of it. In order to highlight the scrolling and highlighting, we will continue to add more sample copy here.",
  },
  {
    id: "list-item-4",
    title: "Item 4",
    content:
      "The content that appears here is a placeholder for the scrollspy page. The relevant navigation link is highlighted as you scroll down the page. The component example contains repetitions of it. In order to highlight the scrolling and highlighting, we will continue to add more sample copy here.",
  },
];

export const ProjectList = [
  {
    title: "Websites for E-Commerce",
    description:
      "Created a comprehensive e-commerce platform with the goal of improving the online purchasing experience. The project's goals were to offer a smooth navigation system, a user-friendly interface, and strong functionality to accommodate a wide variety of products.",
    score: 89,
    total: 100,
    improvement: "+80%",
    icon: "e-commerce-cart",
  },
  {
    title: "Robotics Sensor",
    description:
      "Lidar sensor array was put into use for obstacle identification and real-time mapping. With the use of this data, the rover creates an extensive picture of its environment that helps it safely traverse difficult terrain.",
    score: 95,
    total: 100,
    improvement: "+97%",
    icon: "robotics-project",
  },
  {
    title: "Watch Application",
    description:
      "Keeps an eye on key health indicators like heart rate, steps taken, calories burnt, and sleep habits. makes use of cutting-edge algorithms to deliver precise and useful health insights.",
    score: 92,
    total: 100,
    improvement: "+94%",
    icon: "watch-app",
  },
];

export const ExperienceSkills = [
  {
    name: "Wordpress",
    progress: 85,
    label: "50%",
  },
  {
    name: "PHP",
    progress: 60,
    label: "30%",
  },
  {
    name: "MYSQL",
    progress: 30,
    label: "60%",
  },
];

export const CustomScrollspyItems: CustomScrollspyItem[] = [
  {
    id: "home1",
    title: "Home",
    content: (
      <div className="common-align gap-3 align-items-start">
        <div className="flex-shrink-0">
          <Image
            className="img-fluid"
            src={`${ImagePath}/banner/2.jpg`}
            alt="banner"
            width={150}
            height={100}
            unoptimized
          />
        </div>
        <div className="flex-grow-1">
          <span>
            This content is a stand-in for the scrollspy page. You&apos;ll notice that the relevant navigation link is
            highlighted as you scroll down the page. It appears again in the component example. Here, we&apos;ll
            continue to add sample copy to highlight the scrolling and highlighting.Remember that the JavaScript plugin
            selects the appropriate element from among those that might be displayed. There could be some problems if
            there are several scrollspy targets showing at once.
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "about-me",
    title: "About Me",
    content: (
      <div className="about-box common-align gap-3">
        <Image
          className="img-fluid"
          src={`${ImagePath}/avtar/11.jpg`}
          alt="user"
          width={100}
          height={100}
          unoptimized
        />
        <div>
          <p>
            My name is Lichi Wallien is. I have four years of experience as a software engineer and finished my BE in
            2022. I developed PHP and MySQL when I worked for Lavender, and I believe those skills will be useful in
            this position.
          </p>
          <Button color="primary" href={Href}>
            Read more
            <span className="ms-1">
              <SvgIcon className="fill-icon" iconId="arrowright" />
            </span>
          </Button>
        </div>
      </div>
    ),
  },
  {
    id: "project1",
    title: "Projects",
    content: (
      <Row className="g-3 main-project">
        {ProjectList.map((item, index) => (
          <Col key={index} xl="12">
            <div className="light-card attendance-card">
              <div className="left-overview-content">
                <div className="svg-box">
                  <SvgIcon iconId={item.icon} />
                </div>
              </div>
              <div className="right-overview-content">
                <div>
                  <h6>{item.title}</h6>
                  <span className="text-muted text-ellipsis">{item.description}</span>
                </div>
                <div className="d-flex marks-count">
                  <h5>
                    {item.score}/<sub className="text-muted">{item.total}</sub>
                  </h5>
                  <div className="d-flex justify-content-center align-items-center">
                    <i className="icon-arrow-up txt-success pe-2 f-w-600"></i>
                    <span className="txt-success f-w-500">{item.improvement}</span>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    ),
  },
  {
    id: "experience1",
    title: "Experience",
    content: (
      <Row>
        <Col className="experience-section">
          {ExperienceSkills.map((skill, index) => (
            <div key={index} className="mb-3">
              <p className="mb-2">{skill.name}</p>
              <Progress value={skill.progress} className="text-center">
                {skill.label}
              </Progress>
            </div>
          ))}
        </Col>
      </Row>
    ),
  },
];
