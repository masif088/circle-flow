import { AccordionItems, IconDemoItems } from "@/types/uiKits";
import { Fragment, JSX } from "react";
import { Bell, CheckSquare, MessageCircle } from "react-feather";

export const CardHeaderData = {
  SimpleAccordion: {
    title: "Simple Accordion",
    subTitle: `Drop the <code>collapsed </code> class from the <code> accordion-button </code>element and set its aria-expanded attribute to true.`,
  },
  FlushAccordion: {
    title: "Flush Accordion",
    subTitle: `Add <code>accordion-flush</code> to remove the default<code> background-color</code> , some borders, and some rounded corners to render accordions edge-to-edge with their parent container.`,
  },
  MultipleCollapse: {
    title: "Multiple Collapse Accordion",
    subTitle: `A <code> &lt;button&gt;</code> or<code>  &lt;a&gt;</code> can show and hide multiple elements by referencing them with a selector in its href or data-bs-target attribute.`,
  },
  IconAccordion: {
    title: "With Icons Accordion",
    subTitle: `Use <code>accordion </code>& <code>feather icons</code> through change look icons accordion.`,
  },
  OutlineAccordion: {
    title: "Outline Accordion",
    subTitle: `Made custom <code>accordion-wrapper</code> class use to bring border-left side.`,
  },
  HorizontalAccordion: {
    title: "Horizontal Accordion",
    subTitle: `Add the <code>collapse-horizontal</code> modifier class to transition the width instead of height and set a width on the immediate child element.`,
  },
  CollapseAccordion: {
    title: "Collapse Accordion",
    subTitle: `you can also use a link with the href attribute<code>(and a role="button").</code>In both cases, the <code>data-bs-toggle="collapse"</code> is required.`,
  },
};

export const AccordionList: AccordionItems[] = [
  {
    id: "1",
    icon: true,
    accordionHeading: "Accordion Item #1",
    bodyText: `This is the <b>first item's </b>accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the <b>.accordion-body </b>, though the transition does limit overflow.`,
  },
  {
    id: "2",
    icon: true,
    accordionHeading: "Accordion Item #2",
    bodyText: `This is the <b>second item's </b>accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the <b>.accordion-body </b>, though the transition does limit overflow.`,
  },
  {
    id: "3",
    icon: true,
    accordionHeading: "Accordion Item #",
    bodyText: `This is the <b>third item's </b>accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the <b>.accordion-body </b>, though the transition does limit overflow.`,
  },
];

export const FlushData: AccordionItems[] = [
  {
    id: "flush1",
    accordionHeading: "Accordion Item #1",
    bodyText: `Placeholder content for this accordion, which is intended to demonstrate the <b>.accordion-flush</b>class. This is the first item's accordion body.`,
  },
  {
    id: "flush2",
    accordionHeading: "Accordion Item #2",
    bodyText: `Placeholder content for this accordion, which is intended to demonstrate the <b>.accordion-flush</b>class. This is the second item's accordion body. Let's imagine this being filled with some actual content.`,
  },
  {
    id: "flush3",
    accordionHeading: "Accordion Item #3",
    bodyText: `Placeholder content for this accordion, which is intended to demonstrate the <b>.accordion-flush</b>class. This is the third item's accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.`,
  },
];

export const IconDemoData: IconDemoItems[] = [
  {
    id: "icon1",
    icon: <Bell className="svg-wrapper me-2" />,
    head: " Keep in touch",
    text: (
      <p>
        <b>
          This page might not behave as expected because Windows Internet Explorer isn&apos;t configured to load
          unsigned ActiveX controls.
        </b>{" "}
        or Allow this page to install an unsigned ActiveX Control? Doing so from untrusted sources may harm your
        computer. (Both phrased as conditions that may cause future problems.)
      </p>
    ),
  },
  {
    id: "icon2",
    icon: <MessageCircle className="svg-wrapper me-2" />,
    head: " Chats with others",
    text: (
      <ul className="d-flex flex-column gap-2 accordions-content">
        <li>
          You get the same features in Chat and Chat in Gmail, but the integrated Gmail experience provides a central
          location to communicate with friends, family, or coworkers between emails.
        </li>
        <li>
          <strong>Chat:</strong> Use when you prefer a dedicated chat experience and don&apos;t mind switching between
          different apps.
        </li>
      </ul>
    ),
  },
  {
    id: "icon3",
    icon: <CheckSquare className="svg-wrapper me-2" />,
    head: " Right way to code ",
    text: (
      <ul className="d-flex flex-column gap-2 accordions-content">
        <li>{"1) Decide on the indentation and keep it that way."}</li>
        <li>{"2) Make comments."}</li>
        <li>{"3) Consistent name scheme."}</li>
        <li>{"4) Don't repeat code."}</li>
        <li>{"5) Avoid writing long code lines."}</li>
        <li>{"6) Break down a big task into smaller chunks."}</li>
        <li>{"7) Organize your program into smaller files."}</li>
        <li>{"8) Write clever code that is also readable."}</li>
      </ul>
    ),
  },
];

export const SimpleAccordion1: JSX.Element = (
  <p className="mb-0">
    Web design<b> identifies the goals</b> of a website or webpage and promotes accessibility for all potential users.
    This process involves organizing content and images across a series of pages and integrating applications and other
    interactive elements.
  </p>
);

export const SimpleAccordion2: JSX.Element = (
  <p>
    <strong> Search engine optimization: </strong> Search engine optimization (SEO) is a method for improving the
    chances for a website to be found by search engines. Web design codes information in a way that search engines can
    read it. It can boost business because the site shows up on the top search result pages, helping people to find it.{" "}
    <br /> <br />
    <strong> Mobile responsiveness:</strong> Mobile responsiveness is the feature of a website that allows it to display
    on a mobile device and adapt its layout and proportions to be legible. Web design ensures sites are easy to view and
    navigate from mobile devices. When a website is well-designed and mobile-responsive, customers can reach the
    business with ease. <br />
    <br /> <strong> Improved sales:</strong>Increasing the number of items sold or acquiring more active customers are
    objectives of a compelling website. As web design reaches targeted customers and search engines, it helps the
    business make conversions on their site and improve its sales.
  </p>
);

export const SimpleAccordion3: JSX.Element = (
  <Fragment>
    <p>
      The web design process allows designers to adjust to any preferences and provide effective solutions. There are
      many standard components of every web design, including:
    </p>
    <ul className="d-flex flex-column gap-2 accordions-content">
      <li>{"--> Layout"}</li>
      <li>{"--> Images"}</li>
      <li>{"--> Visual hierarchy"}</li>
      <li>{"--> Color scheme"}</li>
      <li>{"--> Typography"}</li>
      <li>{"--> Navigation"}</li>
      <li>{"--> Readability"}</li>
      <li>{"--> Content"}</li>
    </ul>
  </Fragment>
);

export const OutlineAccordionList: AccordionItems[] = [
  {
    id: "1",
    icon: true,
    accordionHeading: "What do web designers do ?",
    bodyText: SimpleAccordion1,
  },
  {
    id: "2",
    icon: true,
    accordionHeading: "What is the use of web design?",
    bodyText: SimpleAccordion2,
  },
  {
    id: "3",
    icon: true,
    accordionHeading: "What are the elements of web design?",
    bodyText: SimpleAccordion3,
  },
];
