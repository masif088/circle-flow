import { ImagePath } from "@/constants";
import {
  AnimatedTabContent,
  JustifyTab,
  MaterialItems,
  NavItems,
  PillNavItem,
  TabContentItem,
  TabImagesGroup,
  TabsList,
  VerticalNavType,
} from "@/types/uiKits";
import Image from "next/image";
import { Fragment } from "react";
import { ArrowRightCircle } from "react-feather";
import { CardBody, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";

export const CardHeaderData = {
  SimpleTab: {
    title: "Simple Tabs",
    subTitle: `Use <code>nav-link</code> with <code>active</code> class to jump particular tabs.`,
  },
  IconTabs: {
    title: "Icons with Tabs",
    subTitle: `Use <code>nav-link </code>with <code>active </code>class to switch particular tabs and with <code>"Ico" </code>icons you can take <code>"tab".</code>`,
  },
  VerticalTab: {
    title: "Vertical Tabs",
    subTitle: `Use <code>#var-pills-tab</code> id to change vertical tabs.`,
  },
  PillsTab: {
    title: "Pills Tabs",
    subTitle: `Use <code>data-bs-toggle="pill"</code> for tabs pill shape.`,
  },
  JustifyTab: {
    title: "Justify Tabs",
    subTitle: `Use <code>nav-link</code> with <code>active </code>class and set content using flex property.`,
  },
  MaterialLeftStyleTab: {
    title: "Material Style Left Tabs",
    subTitle: `Use <code>nav-link </code>with <code>active </code>class for switching to another tabs and<code> aria-orientation='vertical'</code>for vertical tabs.`,
  },
  MaterialStyleTab: {
    title: "Material Style Tabs",
    subTitle: `Use <code>nav-link </code>with <code>active </code>class to switch and customize tabs.`,
  },
  BorderTabs: {
    title: "Border Tabs",
    subTitle: `Use <code>nav-link </code>with <code>active </code>class to add bottom border styles.`,
  },
  BackgroundPillTabs: {
    title: "Background Pill Tabs",
    subTitle: `Use <code> active</code> class on the<code> nav-link</code> and backdrop tab with the <code> new-pills</code> class.`,
  },
  ArrowTabs: {
    title: "Arrow Tabs",
    subTitle: `Use <code> active </code> class on the<code> nav-link</code> and arrow tab with the <code> new-item</code> class.`,
  },
  BottomTabs: {
    title: "Bottom Tabs",
    subTitle: `Use <code> active </code> class on the<code> nav-link</code>. It is possible to build a arrow tab with the <code>new-item</code> class.`,
  },
  AnimatedTabs: {
    title: "Animated Tabs",
    subTitle: `Use <code> active</code> class on the <code> nav-link</code>. It is possible to build a animated tab with the <code>horizontal-icons-tab </code> class.`,
  },
};

export const SimpleNavData: string[] = ["Home", "Profile", "Contact"];

export const SimpleTabData: TabsList[] = [
  {
    id: "1",
    text: (
      <p className="pt-3">
        This is some placeholder content the <b>Home tab&apos;s </b>associated content. Clicking another tab will toggle
        the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and
        styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible
        and easy-to-use tab component that allows developers to create tabbed navigation effortlessly.
      </p>
    ),
  },
  {
    id: "2",
    text: (
      <div className="pt-3">
        <div className="flex-space flex-wrap align-items-center">
          <Image
            className="tab-img"
            src={`${ImagePath}/avtar/3.jpg`}
            alt="profile"
            width={100}
            height={100}
            unoptimized
          />
          <ul className="d-flex flex-column gap-1">
            <li>
              <strong>{"Visit Us:"}</strong> {"2600 Hollywood Blvd,Florida, United States-33020"}
            </li>
            <li>
              <strong>{"Mail Us:"}</strong> {"contact@us@gmail.com"}
            </li>
            <li>
              <strong>{"Contact Number:"}</strong> {"(954) 357-7760"}
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "3",
    text: (
      <ul className="pt-3 d-flex flex-column gap-1">
        <li>
          {
            "Us Technology offers web & mobile development solutions for all industry verticals.Include a short form using fields that'll help your business understand who's contacting them."
          }
        </li>
        <li>
          <strong>{"Visit Us: "}</strong> {"2600 Hollywood Blvd,Florida, United States- 33020"}
        </li>
        <li>
          <strong>{"Mail Us: "}</strong> {" contact@us@gmail.com"}
        </li>
        <li>
          <strong>{"Contact Number: "}</strong> {"(954) 357-7760"}
        </li>
      </ul>
    ),
  },
];

export const TabIconNavData: NavItems[] = [
  { title: "Home", icon: "icofont-ui-home" },
  { title: "Profile", icon: "icofont-man-in-glasses" },
  { title: "Contact", icon: "icofont-contacts" },
];

export const TabIconData: TabsList[] = [
  {
    id: "1",
    text: (
      <p className="pt-3">
        This is some placeholder content the <b>home tab&apos;s</b> associated content. Clicking another tab will toggle
        the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and
        styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible
        and easy-to-use tab component that allows developers to create tabbed navigation effortlessly.
      </p>
    ),
  },
  {
    id: "2",
    text: (
      <div className="pt-3 mb-0">
        <div className="flex-space flex-wrap align-items-center">
          <Image
            className="tab-img"
            src={`${ImagePath}/avtar/7.jpg`}
            alt="profile"
            width={100}
            height={100}
            unoptimized
          />
          <ul className="d-flex flex-column gap-1">
            <li>
              <strong>{"Visit Us: "}</strong> {"278 Green Avenue Oakland, CA 94612"}
            </li>
            <li>
              <strong>{"Mail Us: "}</strong> {"MichaelMMcGowan@teleworm.us"}
            </li>
            <li>
              <strong>{"Contact Number: "}</strong> {"510-767-0025"}
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "3",
    text: (
      <Fragment>
        <p className="pt-3">
          {
            "Us Technology offers web & mobile development solutions for all industry verticals.Include a short form using fields that'll help your business understand who's contacting them."
          }
        </p>
        <Label>{"Email Address"}</Label>
        <Input type="email" placeholder="youremail@gmail.com" />
      </Fragment>
    ),
  },
];

export const VerticalNavData: VerticalNavType[] = [
  { text: "Home" },
  { text: "Components" },
  { text: "Pages", number: 3 },
  { text: "Settings" },
];

export const VerticalTabData: TabsList[] = [
  {
    id: "1",
    text: (
      <p>
        This is some placeholder content the <b>Home tab&apos;s </b> associated content. Clicking another tab will
        toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content
        visibility and styling. You can use it with tabs, pills, and any other <b>.nav</b>-powered navigation.
      </p>
    ),
  },
  {
    id: "2",
    text: (
      <p>
        This is some placeholder content the <b>Component tab&apos;s </b> associated content. Clicking another tab will
        toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content
        visibility and styling. You can use it with tabs, pills, and any other <b>.nav</b>-powered navigation.
      </p>
    ),
  },
  {
    id: "3",
    text: (
      <p>
        This is some placeholder content the <b>Page tab&apos;s </b> associated content. Clicking another tab will
        toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content
        visibility and styling. You can use it with tabs, pills, and any other <b>.nav</b>-powered navigation.
      </p>
    ),
  },
  {
    id: "4",
    text: (
      <p>
        This is some placeholder content the <b>Setting tab&apos;s </b> associated content. Clicking another tab will
        toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content
        visibility and styling. You can use it with tabs, pills, and any other <b>.nav</b>-powered navigation.
      </p>
    ),
  },
];

export const PillNavData: string[] = ["About Us", "Contact Us", "Blog"];

export const PillTabData: TabsList[] = [
  {
    id: "1",
    text: (
      <p className="pt-3">
        The ultimate goal of every web design is to create a site that will reach its audience and be useful to them. In
        order to achieve that, it is necessary to befriend Google&apos;s mechanisms and algorithms. There is no use of a
        pretty website, if it&apos;s displayed on a 10th page of search results, because this way no one will ever find
        it. That brings us to the topic of Google&apos;s Website Ranking.Generally speaking, it&apos;s a list of pages
        and their keywords, sorted in the order of search results. The higher your place in the ranking is, the more
        people are likely to see your page.
      </p>
    ),
  },
  {
    id: "2",
    text: (
      <ul className="d-flex flex-column gap-1 pt-3">
        <li>
          {" "}
          Create professional web page design. Responsive, fully customizable with easy drag-n-drop nice page editor.
          Adjust colors, fonts, header and footer, layout and other design elements, as well as content and images.
        </li>
        <li>
          <strong>Visit Us: </strong> 4 Marigold Close, Glenmore Park, New South Wales, 2745 Australia- 2745
        </li>
        <li>
          <strong>Mail Us:</strong> SamuelMario@armyspy.com
        </li>
        <li>
          <strong>Contact Number: </strong> (02) 4733 6337
        </li>
      </ul>
    ),
  },
  {
    id: "3",
    text: (
      <div className="pt-3 d-flex align-items-center gap-3 pills-blogger">
        <div className="blog-wrapper">
          <Image
            className="blog-img"
            src={`${ImagePath}/dashboard-2/headphones.png`}
            alt="head-phone"
            width={100}
            height={100}
            unoptimized
          />
        </div>
        <div className="blog-content">
          <p>
            <strong>Smart headphones</strong> — also called smart earbuds or hearable — are high-tech in-ear devices
            that do more than transmit audio. These headphones are usually wireless, and they can sync up with your
            phone, tablet, computer or other Bluetooth-enabled device. The main appeal of hearables is convenience, as
            they allow you to complete common tasks without directly accessing your phone or computer. Smart wireless
            headphones sync up to other devices using Bluetooth technology, and many of their features rely on data from
            your smartphone or computer.
          </p>
        </div>
      </div>
    ),
  },
];

export const JustifyNavData: string[] = ["Web designer", "UX Designer", "IOT Developer"];

export const JustifyTabData: JustifyTab[] = [
  {
    id: "1",
    data: [
      {
        image: "avtar/3.jpg",
        head: "Kathy M. Anderson",
        text: " 440-494-0729",
      },
      {
        image: "avtar/4.jpg",
        head: "Lillian J. Goodfellow",
        text: "239-664-7751",
      },
      {
        image: "avtar/7.jpg",
        head: "Carolyn A. Sutton",
        text: "218-793-6609",
      },
      {
        image: "avtar/11.jpg",
        head: "Mary O. Miller",
        text: "720-744-0921",
      },
      {
        image: "avtar/16.jpg",
        head: "Patricia H. Hummel",
        text: "314-445-1451",
      },
      {
        image: "blog/4.jpg",
        head: "Minnie F. Evans",
        text: "718-740-8438",
      },
    ],
  },
  {
    id: "2",
    data: [
      {
        image: "blog/9.jpg",
        head: "Thomas A. Leroy",
        text: "305-539-6871",
      },
      {
        image: "blog/12.png",
        head: "Mark S. Ward",
        text: "303-561-8880",
      },
      {
        image: "blog/14.png",
        head: "Emily T. Hooper",
        text: "301-553-1836",
      },
      {
        image: "blog/comment.jpg",
        head: "Natasha W. Watson",
        text: "267-605-4499",
      },
      {
        image: "blog/9.jpg",
        head: "Jennifer A. Camacho",
        text: "770-527-7554",
      },
      {
        image: "avtar/3.jpg",
        head: "Ann J. Strickland",
        text: "469-218-4678",
      },
    ],
  },
  {
    id: "3",
    data: [
      {
        image: "avtar/11.jpg",
        head: "Jaclyn T. Duncan",
        text: "413-618-9222",
      },
      {
        image: "avtar/16.jpg",
        head: "Christine H. Lin",
        text: "909-219-0342",
      },
      {
        image: "avtar/3.jpg",
        head: "Ronnie S. Mountain",
        text: "978-426-9732",
      },
      {
        image: "blog/12.png",
        head: "Louise A. Hilliard",
        text: "502-262-5600",
      },
      {
        image: "blog/comment.jpg",
        head: "Kayla Hutt",
        text: "312-456-8275",
      },
      {
        image: "blog/4.jpg",
        head: "Amber Cecil",
        text: "802-662-2407",
      },
    ],
  },
];

export const LeftNavData: string[] = ["Home", "Profile", "Inbox", "Settings"];

export const LeftTabData: TabsList[] = [
  {
    id: "1",
    text: (
      <p>
        {
          "This product is meant for educational purposes only. Any resemblance to real persons, living or dead is purely coincidental. Void where prohibited. Some assembly required. List each check separately by bank number. Batteries not included.Google Web Designer gives you the power to create beautiful and compelling videos, images and HTML5 ads. Use animation and interactive elements to build out your creative vision, then scale your content for different sizes or audiences with responsive and dynamic workflows."
        }
      </p>
    ),
  },
  {
    id: "2",
    text: (
      <>
        <p className="mb-0" />
        <div className="flex-space flex-wrap align-items-center">
          <Image
            className="tab-img"
            src={`${ImagePath}/ecommerce/08.jpg`}
            alt="profile"
            width={100}
            height={100}
            unoptimized
          />
          <ul className="d-flex flex-column gap-1">
            <li>
              <strong> {"Name: "}</strong> {"Jully Catlin"}
            </li>
            <li>
              <strong>{"Visit Us: "}</strong> {"50006 Ehrenberg/Parker,Arkansas-85334"}
            </li>
            <li>
              <strong>{"Mail Us: "}</strong> {"hello.@gmail.com"}
            </li>
            <li>
              <strong>{"Contact Number: "}</strong> {"(928) 923-7940"}
            </li>
          </ul>
        </div>
      </>
    ),
  },
  {
    id: "3",
    text: (
      <CardBody className="p-0">
        <div className="main-inbox">
          <div className="header-inbox justify-content-start gap-2">
            <div className="header-left-inbox">
              <div className="inbox-img">
                <Image src={`${ImagePath}/ecommerce/07.jpg`} alt="profile" width={100} height={100} unoptimized />
              </div>
            </div>
            <div className="inbox-content">
              <h6>{"Dalbult Caslin "}</h6>
              <p className="text-muted">{"stroman.rogers@gmail.com"}</p>
            </div>
          </div>
          <div className="body-inbox mt-2">
            <div className="body-h-wrapper">
              <i className="me-2 tab-space icofont icofont-star" />
              <em>{"Compare Prices Find the Best Computer Assessors Fronted Issue."}</em>
            </div>
            <p className="pt-2">
              {
                "Site speed and design are two of the most important ranking factors Google takes into consideration, as they have the biggest effect of customer staying on site as the website respond faster."
              }
            </p>
          </div>
        </div>
      </CardBody>
    ),
  },
  {
    id: "4",
    text: (
      <p>
        <strong> {"In this situation, you would probably do two things: "}</strong>
        {
          " exit the page, or look for the trusty search bar. If you decide to stick around, a proper search function should take your query and send you to your destination. Problem solved. It's not a perfect experience, but it's a hard one to avoid on larger websites that simply can't link to every piece of content from the homepage."
        }
      </p>
    ),
  },
];

export const MaterialNavData: NavItems[] = [
  { title: "User", icon: "icofont-man-in-glasses" },
  { title: "Description", icon: "icofont-file-document" },
  { title: "Review", icon: "icofont-star" },
];

export const MaterialData: MaterialItems[] = [
  {
    id: "1",
    data: {
      title: "User Details:",
      headers: ["#", "Name", "Country", "Contact No"],
      rows: [
        ["1", "Neha", "India", "5698741236"],
        ["2", "Jacklin", "Thailand", "7800030320"],
      ],
    },
  },
  {
    id: "2",
    data: {
      title: "Description:",
      headers: ["Technology", "Interest", "Salary Expected"],
      rows: [
        ["Web Designer", "HTML,CSS,JS,SCSS", "45000"],
        ["UX Designer", "Figma,Photoshop,craft", "20000"],
      ],
    },
  },
  {
    id: "3",
    data: {
      title: "Review:",
      headers: ["#", "Name", "Country", "Rating"],
      rows: [
        ["1", "Neha", "India", 5],
        ["2", "Irfan", "India", 3],
      ],
    },
  },
];

export const BorderNavData: NavItems[] = [
  { title: "Home", icon: "icofont-ui-home" },
  { title: "Inbox", icon: "icofont-ui-message" },
  { title: "Contact", icon: "icofont-man-in-glasses" },
];

export const BorderData: TabsList[] = [
  {
    id: "1",
    text: (
      <p className="pt-3">
        {"This is some placeholder content the"} <strong>{"Home tab's"} </strong>{" "}
        {
          "associated content. Clicking another tab will toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and styling. You can use it with tabs, pills, and any other "
        }
        <strong>{".nav"}</strong>
        {"-powered navigation.To convey the "}
        <strong>{"active "}</strong>
        {" state to assistive technologies, use the "}
        <strong>{"aria-current "}</strong>
        {" attribute — using the page value for current page, or true for the current item in a set. The base "}
        <strong>{"nav "}</strong>
        {
          " component is built with flexbox and provide a strong foundation for building all types of navigation components."
        }
      </p>
    ),
  },
  {
    id: "2",
    text: (
      <CardBody className=" pb-0">
        <div className="main-inbox">
          <div className="header-inbox">
            <div className="header-left-inbox">
              <div className="inbox-img">
                <Image src={`${ImagePath}/ecommerce/06.jpg`} alt="profile" width={100} height={100} unoptimized />
              </div>
              <div className="inbox-content">
                <h6>{"Dalbult Caslin "}</h6>
                <p className="text-muted">{"stroman.rogers@gmail.com"}</p>
              </div>
            </div>
            <ul className="header-right-inbox flex-row">
              <li>
                <p>{"8 JAN 11:30PM"}</p>
              </li>
              <li>
                <i className="txt-danger icofont icofont-ui-delete" />
              </li>
              <li>
                <i className="icofont icofont-telegram" />
              </li>
            </ul>
          </div>
          <div className="body-inbox mt-2">
            <div className="body-h-wrapper">
              <i className="me-2 tab-space icofont icofont-star" />
              <em>{"Compare Prices Find the Best Computer Assessors Fronted Issue."}</em>
            </div>
            <p className="pt-2">
              {
                "Site speed and design are two of the most important ranking factors Google takes into consideration, as they have the biggest effect of customer staying on site as the website respond faster."
              }
            </p>
          </div>
        </div>
      </CardBody>
    ),
  },
  {
    id: "3",
    text: (
      <CardBody className="px-0 pb-0">
        <Form>
          <FormGroup>
            <Label>{"Email address"}</Label>
            <Input type="email" placeholder="youremail@gmail.com" />
          </FormGroup>
          <FormGroup className="mb-0">
            <Label>{"Example textarea"}</Label>
            <Input type="textarea" rows={3} />
          </FormGroup>
        </Form>
      </CardBody>
    ),
  },
];

export const BackgroundPillData: PillNavItem[] = [
  { title: "Sofa", href: "#pills-sofa" },
  { title: "Chairs", href: "#pills-chairs" },
  { title: "Tables", href: "#pills-tables" },
];

export const PillTabContentData: TabImagesGroup[] = [
  {
    tab: "Sofa",
    alt: "sofa",
    images: ["switch/s1.jpg", "switch/s2.jpg", "switch/s3.jpg"],
  },
  {
    tab: "Chairs",
    alt: "chairs",
    images: ["switch/c1.jpg", "switch/c2.jpg", "switch/c3.jpg"],
  },
  {
    tab: "Tables",
    alt: "table",
    images: ["switch/t1.jpg", "switch/t2.jpg", "switch/t3.jpg"],
  },
];

export const ArrowData: PillNavItem[] = [
  { title: "Account Info", href: "#pills-account" },
  { title: "Portfolio", href: "#pills-portfolio" },
  { title: "Skills", href: "#pills-skills" },
  { title: "Installment", href: "#pills-installment" },
];

export const ArrowTabData: TabsList[] = [
  {
    id: "1",
    text: (
      <>
        <div className="common-box">
          <ArrowRightCircle size={24} />
          <p>
            Your account details serve as the digital gateway to safe, customized online experiences. Modern security
            measures are in place to safeguard your data, and we have given top priority to the smooth handling of your
            account details during the building of our website.
          </p>
        </div>
        <div className="common-box">
          <ArrowRightCircle />
          <p>
            We design systems that enable customers to easily update and access their account information, from
            user-friendly interfaces to simple navigation. Because of our dedication to openness, you have easy access
            to change settings, see transaction history, and customize your preferences while being informed. With our
            website solutions, you can take account management to the next level. Your information is protected, and
            your digital trip is customized to meet your demands.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "2",
    text: (
      <>
        <Row className="g-3">
          <Col xs="4">
            <Image
              className="img-navbar"
              src={`${ImagePath}/switch/t4.jpg`}
              alt="table"
              width={100}
              height={100}
              unoptimized
            />
          </Col>
          <Col xs="4">
            <Image
              className="img-navbar"
              src={`${ImagePath}/switch/t5.jpg`}
              alt="table"
              width={100}
              height={100}
              unoptimized
            />
          </Col>
          <Col xs="4">
            <Image
              className="img-navbar"
              src={`${ImagePath}/switch/t6.jpg`}
              alt="table"
              width={100}
              height={100}
              unoptimized
            />
          </Col>
        </Row>
      </>
    ),
  },
  {
    id: "3",
    text: (
      <div className="skill-tab">
        <h6 className="pb-1">In what area are you an expert?</h6>
        <p>
          Summarize your expertise for us in a few crucial terms. Make careful to select these tags carefully, since
          they will appear on your portfolio page.
        </p>
        <ul>
          <li>HTML5</li>
          <li>CSS3</li>
          <li>Javascript</li>
          <li>React</li>
          <li>SQL</li>
        </ul>
      </div>
    ),
  },
  {
    id: "4",
    text: (
      <>
        <div className="common-box">
          <ArrowRightCircle />
          <p>
            {
              "We will handle your payment procedure, saving you the trouble of following up with clients after each assignment. We'll try our hardest to make sure you receive your money promptly and equitably."
            }
          </p>
        </div>
        <div className="common-box">
          <ArrowRightCircle />
          <p>
            {
              "Seamless website development requires a foundation that's reliable and efficient. Enter the installment process - the bedrock of building a powerful online presence. Installments in website development refer to the strategic implementation of features, functionalities, and updates in a phased manner, ensuring smooth integration and optimal performance."
            }{" "}
          </p>
        </div>
      </>
    ),
  },
];

export const BottomTabData: TabContentItem[] = [
  {
    id: "1",
    title: "CSS",
    image: "tree/css.png",
    alt: "CSS",
    paragraphs: [
      `"One of the three main web technologies is CSS. The terms "cascading" and "style," with cascading indicating how one style can cascade from another, are actually the key to understanding CSS, which stands for Cascading Style Sheets."`,
      `To specify how HTML code will appear on a website, utilize CSS.`,
    ],
  },
  {
    id: "2",
    title: "Vendors",
    image: "tree/vendor.png",
    alt: "Vendor",
    active: true,
    paragraphs: [
      `To improve the development of your website, find a carefully chosen list of premier suppliers. Use our dependable network to locate the ideal partners for the accomplishment of your project.`,
      `Cutting-edge design tools, or specialized services, our curated list ensures you have access to the best resources for a seamless and successful website development experience.`,
    ],
  },
  {
    id: "3",
    title: "Javascript",
    image: "tree/js.png",
    alt: "JS",
    paragraphs: [
      `Development of interactive and adaptable websites is made possible by JavaScript, the web's dynamic programming language.`,
      `Building strong and interactive online apps requires JavaScript, which is essential for everything from enabling asynchronous requests to designing captivating user interfaces.`,
    ],
  },
];

export const BottomData: PillNavItem[] = [
  {
    title: "CSS",
    href: "#pills-css",
    alt: "CSS",
    image: "tree/css.png",
  },
  {
    title: "Vendors",
    href: "#pills-vendor",
    alt: "Vendor",
    image: "tree/vendor.png",
  },
  {
    title: "Javascript",
    href: "#pills-js",
    alt: "JS",
    image: "tree/js.png",
  },
];

export const AnimatedData: PillNavItem[] = [
  {
    title: "Home",
    href: "#h-home",
    icon: "icofont-building-alt",
  },
  {
    title: "Profile",
    href: "#h-profile",
    icon: "icofont-user-male",
  },
  {
    title: "About Us",
    href: "#h-about",
    icon: "icofont-business-man",
  },
  {
    title: "Gallery",
    href: "#h-gallery",
    icon: "icofont-picture",
  },
  {
    title: "FAQ",
    href: "#h-faq",
    icon: "icofont-question-circle",
  },
];

export const AnimatedTabContentData: AnimatedTabContent[] = [
  {
    id: "1",
    content: (
      <p className="pt-3">
        {"This is some placeholder content for the"} <b>{"Home tab's"} </b>
        {
          "associated content. Clicking another tab will toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible and easy-to-use tab component that allows developers to create tabbed navigation effortlessly."
        }
      </p>
    ),
  },
  {
    id: "2",
    content: (
      <p className="pt-3">
        {" This is some placeholder content the "}
        <b>{"Profile tab's"}</b>
        {
          " associated content. Clicking another tab will toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible and easy-to-use tab component that allows developers to create tabbed navigation effortlessly."
        }
      </p>
    ),
  },
  {
    id: "3",
    content: (
      <p className="pt-3">
        {"This is some placeholder content the "} <b>{"About tab's"} </b>
        {
          "associated content. Clicking another tab will toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible and easy-to-use tab component that allows developers to create tabbed navigation effortlessly."
        }
      </p>
    ),
  },
  {
    id: "4",
    content: (
      <p className="pt-3">
        {"This is some placeholder content the "} <b>{"Gallery tab's"} </b>
        {
          "associated content. Clicking another tab will toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible and easy-to-use tab component that allows developers to create tabbed navigation effortlessly."
        }
      </p>
    ),
  },
  {
    id: "5",
    content: (
      <p className="pt-3">
        {"This is some placeholder content the "} <b>{"FAQ tab's"} </b>
        {
          "associated content. Clicking another tab will toggle the visibility of this one for the next. The tab JavaScript swaps classes to control the content visibility and styling. You can use it with tabs, pills, and any other .nav-powered navigation. Bootstrap provides a flexible and easy-to-use tab component that allows developers to create tabbed navigation effortlessly."
        }
      </p>
    ),
  },
];
