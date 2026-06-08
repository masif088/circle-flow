import { Badge, Card, CardBody, CardHeader } from "reactstrap";

const InstructionCards = () => {
  return (
    <>
      <Card>
        <CardHeader className="wow-title">
          <h5>
            <Badge color="primary" pill className="me-2">
              1
            </Badge>
            Setup wow.js
          </h5>
          <p className="f-m-light mt-1">(You can link to another CSS animation library by changing wow.js settings)</p>
        </CardHeader>
        <CardBody>
          <code>&lt;link rel=&quot;stylesheet&ldquo; href=&quot;css/animate.css&quot; /&gt;</code>
        </CardBody>
      </Card>
      <Card>
        <CardHeader className="wow-title">
          <h5>
            <Badge color="primary" pill className="me-2">
              2
            </Badge>
            Link and activate wow.js
          </h5>
        </CardHeader>
        <CardBody>
          <pre className="custom-scrollbar">{`<script src="js/wow.min.js"></script>
<script>
  new WOW().init();
</script>`}</pre>
        </CardBody>
      </Card>
      <Card>
        <CardHeader className="wow-title">
          <h5>
            <Badge color="primary" pill className="me-2">
              3
            </Badge>
            Make an element revealable
          </h5>
          <p className="f-m-light mt-1">(You can change this CSS class in the WOW settings to avoid name conflicts.)</p>
        </CardHeader>
        <CardBody>
          <pre>{`<div class="wow">
  Content to Reveal Here
</div>`}</pre>
        </CardBody>
      </Card>
      <Card>
        <CardHeader className="wow-title">
          <h5>
            <Badge color="primary" pill className="me-2">
              4
            </Badge>
            Choose the animation style
          </h5>
          <p className="f-m-light mt-1">
            Pick an animation style in Animate.css , then add the CSS class to the HTML element
          </p>
        </CardHeader>
        <CardBody>
          <pre className="custom-scrollbar">{`<div class="wow animate__animated animate__bounceInUp">
  Content to Reveal Here
</div>`}</pre>
        </CardBody>
      </Card>
      <Card>
        <CardHeader className="wow-title">
          <h5>
            <Badge color="success" pill className="me-2">
              Extra
            </Badge>
            Advance Options
          </h5>
        </CardHeader>
        <CardBody>
          <div>
            <div className="line">
              <p>
                <strong>data-wow-duration: </strong>Change the animation duration
                <br />
                <strong>data-wow-delay: </strong>Delay before the animation starts
                <br />
                <strong>data-wow-offset: </strong>Distance to start the animation (related to the browser bottom)
                <br />
                <strong>data-wow-iteration: </strong>Number of times the animation is repeated
                <br />
              </p>
              <pre className="mb-0 custom-scrollbar">
                &lt;section class=&quot;wow slideInLeft&quot; data-wow-duration=&quot;2s&quot;
                data-wow-delay=&quot;5s&quot;&gt;
                <br />
                &lt;/section&gt;
                <br />
                &lt;section class=&quot;wow slideInRight&quot; data-wow-offset=&quot;10&quot;
                data-wow-iteration=&quot;10&quot;&gt;
                <br />
                &lt;/section&gt;
              </pre>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader className="wow-title">
          <h5>
            <Badge color="danger" pill className="me-2">
              Settings
            </Badge>
            Customize Settings
          </h5>
        </CardHeader>
        <CardBody>
          <div>
            <div className="line">
              <p>
                <strong>boxClass: </strong>Class name that reveals the hidden box when user scrolls.
              </p>
              <p>
                <strong>animateClass: </strong>Class name that triggers the CSS animations (’animated’ by default for
                the animate.css library)
              </p>
              <p>
                <strong>offset: </strong>Define the distance between the bottom of browser viewport and the top of
                hidden box.
                <br />
                When the user scrolls and reach this distance the hidden box is revealed.
              </p>
              <p>
                <strong>mobile: </strong>Turn on/off wow.js on mobile devices.
              </p>
              <p>
                <strong>live: </strong>consatantly check for new WOW elements on the page.
              </p>
              <pre className="mb-0 custom-scrollbar">
                {"wow = new WOW("}
                <br />
                {"{"}
                <br />
                {"boxClass: 'wow', // default"}
                <br />
                {"animateClass: 'animated', // default"}
                <br />
                {"offset: 0, // default"}
                <br />
                {"mobile: true, // default"}
                <br />
                {"live: true // default"}
                <br />
                {"}"}
                <br />
                {")"}
                <br />
                {"wow.init();"}
              </pre>
            </div>
          </div>
        </CardBody>
      </Card>
    </>
  );
};

export default InstructionCards;
