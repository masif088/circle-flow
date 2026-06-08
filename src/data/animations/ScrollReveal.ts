export const DocumentationCardTitle = {
  title: "How to Use Scroll Reveal (Customize options according to requirements)",
  subtitle: "Add <code>.reveal</code> className to any tag for Archive animation like this",
};

export const ScrollRevealSettings = [
  {
    comment: "'bottom', 'left', 'top', 'right'",
    properties: [{ name: "origin", value: "'bottom'" }],
  },
  {
    comment: "Can be any valid CSS distance, e.g. '5rem', '10%', '20vw', etc.",
    properties: [{ name: "distance", value: "'20px'" }],
  },
  {
    comment: "Time in milliseconds.",
    properties: [
      { name: "duration", value: "500" },
      { name: "delay", value: "0" },
    ],
  },
  {
    comment: "Starting angles in degrees, will transition from these values to 0 in all axes.",
    properties: [{ name: "rotate", value: "{ x: 0, y: 0, z: 0 }", isObject: true }],
  },
  {
    comment: "Starting opacity value, before transitioning to the computed opacity.",
    properties: [{ name: "opacity", value: "0" }],
  },
  {
    comment: "Starting scale value, will transition from this value to 1",
    properties: [{ name: "scale", value: "0.9" }],
  },
  {
    comment: "Accepts any valid CSS easing, e.g. 'ease', 'ease-in-out', 'linear', etc.",
    properties: [{ name: "easing", value: "'cubic-bezier(0.6, 0.2, 0.1, 1)'" }],
  },
  {
    comment:
      "is the default reveal container. You can pass either:\nDOM Node, e.g. document.querySelector('.fooContainer')\nSelector, e.g. '.fooContainer'",
    properties: [{ name: "container", value: "'.fooContainer'" }],
  },
  {
    comment: "true/false to control reveal animations on mobile.",
    properties: [{ name: "mobile", value: "true" }],
  },
  {
    comment:
      "true: reveals occur every time elements become visible\nfalse: reveals occur once as elements become visible",
    properties: [{ name: "reset", value: "false" }],
  },
  {
    comment:
      "'always' — delay for all reveal animations\n'once' — delay only the first time reveals occur\n'onload' - delay only for animations triggered by first load",
    properties: [{ name: "useDelay", value: "'always'" }],
  },
  {
    comment:
      "Change when an element is considered in the viewport. The default value of 0.20 means 20% of an element must be visible for its reveal to occur.",
    properties: [{ name: "viewFactor", value: "0.2" }],
  },
  {
    comment:
      "Pixel values that alter the container boundaries.\ne.g. Set `{ top: 48 }`, if you have a 48px tall fixed toolbar.\n--\nVisual Aid: https://scrollrevealjs.org/assets/viewoffset.png",
    properties: [{ name: "viewOffset", value: "{ top: 0, right: 0, bottom: 0, left: 0 }", isObject: true }],
  },
  {
    comment: "Callbacks that fire for each triggered element reveal, and reset.",
    properties: [
      { name: "beforeReveal", value: "function(domEl) {}", isFunction: true },
      { name: "beforeReset", value: "function(domEl) {}", isFunction: true },
    ],
  },
  {
    comment: "Callbacks that fire for each completed element reveal, and reset.",
    properties: [
      { name: "afterReveal", value: "function(domEl) {}", isFunction: true },
      { name: "afterReset", value: "function(domEl) {}", isFunction: true },
    ],
  },
];
