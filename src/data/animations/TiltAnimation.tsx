export const TiltCards = [
  {
    id: 1,
    title: "Parallax hover tilt effect",
    image: "lightgallry/03.jpg",
    tiltProps: {
      perspective: 300,
      tiltMaxAngleX: 5,
      tiltMaxAngleY: 5,
      transitionSpeed: 400,
    },
    content: (
      <>
        <h6 className="sub-title mt-4">How to Use:</h6>
        <ol className="mb-0">
          <li className="m-b-20">
            A tiny requestAnimationFrame powered 60+fps lightweight parallax hover tilt effect.
          </li>
          <li className="m-b-20">
            <div className="line">
              Add <code>transform-style: preserve-3d </code>to your tilt element.
            </div>
          </li>
          <li>
            <div className="line">
              Add <code>transform: translateZ(20px)</code> to inner elements.
            </div>
          </li>
        </ol>
      </>
    ),
    colClass: "col-xxl-4 box-col-6 col-lg-6",
    cardClass: "height-equal",
  },
  {
    id: 2,
    title: "Glare effect:",
    image: "lightgallry/04.jpg",
    tiltProps: {
      glareEnable: true,
      glareMaxOpacity: 0.5,
      perspective: 200,
      tiltMaxAngleX: 10,
      tiltMaxAngleY: 10,
      transitionSpeed: 300,
    },
    content: (
      <>
        <h6 className="sub-title mt-4">How to Use:</h6>
        <div className="line">
          <span>
            Setting this option will enable a glare effect. You can tweak glare value with{" "}
            <code>{"{ maxGlare: .5 }"}</code>
          </span>
          <pre className="mb-0 pre-mt">
            <code>
              {"$('.js-tilt').tilt({"}
              <br />
              {"    glare: true,maxGlare: .5"}
              <br />
              {"})"}
            </code>
          </pre>
        </div>
      </>
    ),
    colClass: "col-xxl-4 box-col-6 col-lg-6",
    cardClass: "",
  },
  {
    id: 3,
    title: "Keep floating:",
    image: "lightgallry/05.jpg",
    tiltProps: {
      reset: false,
      perspective: 150,
      tiltMaxAngleX: 5,
      tiltMaxAngleY: 5,
      transitionSpeed: 200,
    },
    content: (
      <>
        <h6 className="sub-title mt-4">How to Use:</h6>
        <div className="line">
          <span>Setting this option will not reset the tilt element when the user mouse leaves the element.</span>
          <pre className="mb-0 pre-mt">
            <code>
              {"$('.js-tilt').tilt({"}
              <br />
              {"     reset: false"}
              <br />
              {"})"}
            </code>
          </pre>
        </div>
      </>
    ),
    colClass: "col-xxl-4 box-col-6 col-lg-6",
    cardClass: "",
  },
  {
    id: 4,
    title: "Scale on hover",
    image: "lightgallry/06.jpg",
    tiltProps: {
      scale: 1.01,
      perspective: 250,
      tiltMaxAngleX: 20,
      tiltMaxAngleY: 20,
      transitionSpeed: 1000,
    },
    content: (
      <>
        <h6 className="sub-title mt-4">How to Use:</h6>
        <span>Setting this option will scale tilt element on hover.</span>
        <pre className="mb-0 pre-mt">
          <code>
            {"$('.js-tilt').tilt({"}
            <br />
            {"     scale: 1.2"}
            <br />
            {"})"}
          </code>
        </pre>
      </>
    ),
    colClass: "col-xxl-4 box-col-6 col-lg-6",
    cardClass: "o-hidden",
  },
  {
    id: 5,
    title: "Disable Y axis",
    image: "lightgallry/07.jpg",
    tiltProps: {
      tiltAxis: "x" as const,
      perspective: 250,
      tiltMaxAngleX: 10,
      tiltMaxAngleY: 0,
      transitionSpeed: 100,
    },
    content: (
      <>
        <h6 className="sub-title mt-4">The most basic usage:</h6>
        <span>Setting this option will disable the Y-Axis on the tilt element.</span>
        <pre className="mb-0 pre-mt">
          <code>
            {"$('.js-tilt').tilt({"}
            <br />
            {"     axis: x"}
            <br />
            {"})"}
          </code>
        </pre>
      </>
    ),
    colClass: "col-xxl-4 box-col-6 col-lg-6",
    cardClass: "",
  },
  {
    id: 6,
    title: "Disable X axis",
    image: "lightgallry/08.jpg",
    tiltProps: {
      tiltAxis: "y" as const,
      perspective: 250,
      tiltMaxAngleX: 0,
      tiltMaxAngleY: 10,
      transitionSpeed: 250,
    },
    content: (
      <>
        <h6 className="sub-title mt-4">The most basic usage:</h6>
        <span>Setting this option will disable the X-Axis on the tilt element.</span>
        <pre className="mb-0 pre-mt">
          <code>
            {"$('.js-tilt').tilt({"}
            <br />
            {"     axis: Y"}
            <br />
            {"})"}
          </code>
        </pre>
      </>
    ),
    colClass: "col-xxl-4 box-col-6 col-lg-6",
    cardClass: "",
  },
];
