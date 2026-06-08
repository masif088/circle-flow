import { BlockQuotes, CardBodyDataType, DescriptionItem, NestedListItem, TableHeadType } from "@/types/uiKits";
import { JSX } from "react";
import { Col, Row } from "reactstrap";

export const CardHeaderItems = {
  Heading: {
    title: "Headings",
    subTitle: `All HTML headings, <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code>, are available.`,
  },
  ColoredHeadings: {
    title: "Colored Headings",
    subTitle: `All HTML headings, <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code>, are available.`,
  },
  FontWeight: {
    title: "Font Weight",
    subTitle: `Using <code>f-w-*</code> class, you can change the font weight.`,
  },
  Listing: {
    title: "Listing Typography",
    subTitle: `All typography list:- <code>&lt;ul&gt;</code>,<code>&lt;ol&gt;</code> &amp; <code>&lt;dl&gt;</code>`,
  },
  DisplayHeading: {
    title: "Display Headings",
    subTitle: `When you need a heading to stand out, consider using a <mark>display heading</mark>&mdash;a larger, slightly more opinionated heading style.`,
  },
  InlineTextElements: {
    title: "Inline Text Elements",
    subTitle: `Styling for common inline HTML5 elements.`,
  },
  TextColor: {
    title: "Text Colors",
    subTitle: `You give text color by using <code>txt-*</code> classes.`,
  },
  BlockQuotesCard: {
    title: "Blockquote",
    subTitle: `The <code>&lt;blockquote&gt;</code> tag specifies a section that is quoted from another source.`,
  },
};

export const HeadingTableHead: TableHeadType[] = [
  {
    class: "pt-0",
    name: "Code",
  },
  {
    class: "pt-0",
    name: "Font-Size",
  },
  {
    class: "pt-0",
    name: "Heading",
  },
];

export const ColorHeadItems: TableHeadType[] = [
  {
    class: "pt-0",
    name: "Code",
  },
  {
    class: "pt-0",
    name: "Heading",
  },
];

export const HeadingItems: CardBodyDataType[] = [
  {
    code: "<h1></h1>",
    fontSize: <h1 className="mb-0">1.625rem</h1>,
    heading: (
      <h1>
        <span>Heading 1 (MEGA)</span>
      </h1>
    ),
  },
  {
    code: "<h2></h2>",
    fontSize: <h2 className="mb-0">1.5rem</h2>,
    heading: (
      <h2>
        <span>Heading 2 (XL)</span>
      </h2>
    ),
  },
  {
    code: "<h3></h3>",
    fontSize: <h3 className="mb-0">1.375rem</h3>,
    heading: (
      <h3>
        <span>Heading 3 (LARGE)</span>
      </h3>
    ),
  },
  {
    code: "<h4></h4>",
    fontSize: <h4 className="mb-0">1.25rem</h4>,
    heading: (
      <h4>
        <span>Heading 4 (MEDIUM)</span>
      </h4>
    ),
  },
  {
    code: "<h5></h5>",
    fontSize: <h5 className="mb-0">1.125rem</h5>,
    heading: (
      <h5>
        <span>Heading 5 (SMALL)</span>
      </h5>
    ),
  },
  {
    code: "<h6></h6>",
    fontSize: <h6 className="mb-0">1rem</h6>,
    heading: (
      <h6>
        <span>Heading 6</span>
      </h6>
    ),
  },
];

export const ColoredHeadingsItems: CardBodyDataType[] = [
  {
    code: "<h1></h1>",
    fontSize: (
      <h1>
        <span className="txt-primary"> Heading 1</span> Sub Heading
      </h1>
    ),
  },
  {
    code: "<h2></h2>",
    fontSize: (
      <h2>
        <span className="txt-secondary"> Heading 1</span> Sub Heading
      </h2>
    ),
  },
  {
    code: "<h3></h3>",
    fontSize: (
      <h3>
        <span className="txt-success"> Heading 1</span> Sub Heading
      </h3>
    ),
  },
  {
    code: "<h4></h4>",
    fontSize: (
      <h4>
        <span className="txt-info"> Heading 1</span> Sub Heading
      </h4>
    ),
  },
  {
    code: "<h5></h5>",
    fontSize: (
      <h5>
        <span className="txt-warning"> Heading 1</span> Sub Heading
      </h5>
    ),
  },
  {
    code: "<h6></h6>",
    fontSize: (
      <h6>
        <span className="txt-danger"> Heading 1</span> Sub Heading
      </h6>
    ),
  },
];

export const FontWeightItems: CardBodyDataType[] = [
  {
    fontWeight: (
      <h1 className="f-w-900">
        You can set bolder font weight Heading 1 using <code>f-w-900</code>
      </h1>
    ),
  },
  {
    fontWeight: (
      <h2 className="f-w-700">
        You can set bold font weight Heading 2 using <code>f-w-700</code>
      </h2>
    ),
  },
  {
    fontWeight: (
      <h3 className="f-w-600">
        You can set medium font weight Heading 3 using <code>f-w-600</code>
      </h3>
    ),
  },
  {
    fontWeight: (
      <h4 className="f-w-500">
        You can set normal font weight Heading 4 using <code>f-w-500</code>
      </h4>
    ),
  },
  {
    fontWeight: (
      <h5 className="f-w-400">
        You can set light font weight Heading 5 using <code>f-w-400</code>
      </h5>
    ),
  },
  {
    fontWeight: (
      <h6 className="f-w-300">
        You can set light font weight Heading 6 using <code>f-w-300</code>
      </h6>
    ),
  },
];

export const UnOrderListItems: NestedListItem[] = [
  { text: "This is a list." },
  { text: "It appears completely unstyled." },
  { text: "Structurally, it's still a list." },
  { text: "However, this style only applies to immediate child elements." },
  {
    text: "Nested lists:",
    children: [
      { text: "Are unaffected by this style" },
      { text: "Will still show a bullet" },
      { text: "And have appropriate left margin" },
    ],
  },
  { text: "This may still come in handy in some situations." },
];

export const OrderedListItems: NestedListItem[] = [
  { text: "This is a list." },
  { text: "It appears completely unstyled." },
  { text: "Structurally, it's still a list." },
  { text: "However, this style only applies to immediate child elements." },
  {
    text: "Nested lists:",
    children: [
      { text: "Are unaffected by this style" },
      { text: "Will still show a bullet" },
      { text: "And have appropriate left margin" },
    ],
  },
  { text: "This may still come in handy in some situations." },
];

export const DescriptionListData: DescriptionItem[] = [
  {
    term: "Description lists",
    description: "A description list is perfect for defining terms.",
  },
  {
    term: "Term",
    description: (
      <>
        <p>Definition for the term.</p>
        <p>And some more placeholder definition text.</p>
      </>
    ),
  },
  {
    term: "Another term",
    description: "This definition is short, so no extra paragraphs or anything.",
  },
  {
    term: "Truncated term is truncated",
    description: "This can be useful when space is tight. Adds an ellipsis at the end.",
  },
  {
    term: "Nesting",
    description: (
      <Row tag="dl">
        <Col sm="4" tag="dt">
          Nested definition list
        </Col>
        <Col sm="8" tag="dd">
          I heard you like definition lists. Let me put a definition list inside your definition list.
        </Col>
      </Row>
    ),
  },
];

export const DisplayHeadingsListItems: CardBodyDataType[] = [
  {
    element: <h1 className="display-1">Display 1</h1>,
  },
  {
    element: <h2 className="display-2">Display 2</h2>,
  },
  {
    element: <h3 className="display-3">Display 3</h3>,
  },
  {
    element: <h4 className="display-4">Display 4</h4>,
  },
  {
    element: <h5 className="display-5">Display 5</h5>,
  },
  {
    element: <h6 className="display-6">Display 6</h6>,
  },
];

export const InlineTextEleListItems: JSX.Element[] = [
  <p className="mb-0" key="mark">
    You can use the mark tag to <mark>highlight</mark> text.
  </p>,

  <p className="mb-0" key="del">
    <del>This line of text is meant to be treated as deleted text.</del>
  </p>,

  <p className="mb-0" key="s">
    <s>This line of text is meant to be treated as no longer accurate.</s>
  </p>,

  <p className="mb-0" key="ins">
    <ins>This line of text is meant to be treated as an addition to the document.</ins>
  </p>,

  <p className="mb-0" key="u">
    <u>This line of text will render as underlined</u>
  </p>,

  <p className="mb-0" key="small">
    <small>This line of text is meant to be treated as fine print.</small>
  </p>,

  <p className="mb-0" key="strong">
    <strong>This line rendered as bold text.</strong>
  </p>,

  <p className="mb-0" key="em">
    <em>This line rendered as italicized text.</em>
  </p>,
];

export const ColoredTextListItems: JSX.Element[] = [
  <p key="txt-primary" className="txt-primary mb-0">
    The <code>txt-primary</code> class can be used to create an text like this one.
  </p>,

  <p key="txt-secondary" className="txt-secondary mb-0">
    The <code>txt-secondary</code> class can be used to create an text like this one.
  </p>,

  <p key="txt-success" className="txt-success mb-0">
    The <code>txt-success</code> class can be used to create an text like this one. class
  </p>,

  <p key="txt-info" className="txt-info mb-0">
    The <code>txt-info</code> class can be used to create an text like this one. class
  </p>,

  <p key="txt-warning" className="txt-warning mb-0">
    The <code>txt-warning</code> class can be used to create an text like this one.
  </p>,

  <p key="txt-danger" className="txt-danger mb-0">
    The <code>txt-danger</code> class can be used to create an text like this one.
  </p>,

  <p key="txt-dark" className="txt-dark mb-0">
    The <code>txt-dark</code> class can be used to create an text like this one.
  </p>,
];

export const BlockQuotesListItems: BlockQuotes[] = [
  {
    color: "primary",
    text: "The only impossible journey is the one you never begin.",
    footer: "Tony Robbins",
  },
  {
    color: "warning",
    class: "text-center",
    text: "In this life we cannot do great things. We can only do small things with great love.",
    footer: "Mother Teresa",
  },
  {
    color: "success",
    class: "text-end",
    text: "Live in the sunshine, swim the sea, drink the wild air.",
    footer: "Ralph Waldo Emerson",
  },
];
