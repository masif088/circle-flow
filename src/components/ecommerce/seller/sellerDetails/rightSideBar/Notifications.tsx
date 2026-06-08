import {
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  FormGroup,
  Input,
  Label,
  UncontrolledTooltip,
} from "reactstrap";

const Notifications = () => {
  return (
    <AccordionItem>
      <AccordionHeader targetId="3">Notifications</AccordionHeader>
      <AccordionBody accordionId="3">
        <div className="notification-wrapper">
          <FormGroup check className="checkbox checkbox-primary mb-0">
            <Input id="checkbox-primary-1" type="checkbox" />
            <Label htmlFor="checkbox-primary-1">Receive notification for new orders.</Label>
          </FormGroup>
          <FormGroup check className="checkbox checkbox-primary mb-0">
            <Input id="checkbox-primary-2" type="checkbox" />
            <Label htmlFor="checkbox-primary-2">Receive notification for returns.</Label>
          </FormGroup>
          <FormGroup check className="checkbox checkbox-primary mb-0">
            <Input id="checkbox-primary-3" type="checkbox" />
            <Label htmlFor="checkbox-primary-3">Receive notification for customer reviews.</Label>
          </FormGroup>
          <FormGroup check className="checkbox checkbox-primary mb-0">
            <Input id="checkbox-primary-4" type="checkbox" />
            <Label htmlFor="checkbox-primary-4">Receive notification for product reviews.</Label>
          </FormGroup>
        </div>
        <p className="f-w-500">Receive Notification On&colon;</p>
        <ul className="checkbox-wrapper">
          <li id="whatsApp">
            <Input className="checkbox-shadow" id="checkbox-icon" type="checkbox" />
            <Label check htmlFor="checkbox-icon">
              <i className="fa fa-whatsapp"></i>
            </Label>
            <UncontrolledTooltip target={"whatsApp"}>whatsApp</UncontrolledTooltip>
          </li>
          <li id="SMS">
            <Input className="checkbox-shadow" id="checkbox-icon1" type="checkbox" />
            <Label check htmlFor="checkbox-icon1">
              <i className="fa fa-comments"></i>
            </Label>
            <UncontrolledTooltip target={"SMS"}>SMS</UncontrolledTooltip>
          </li>
          <li id="E-mail">
            <Input className="checkbox-shadow" id="checkbox-icon2" type="checkbox" />
            <Label check htmlFor="checkbox-icon2">
              <i className="fa fa-envelope"></i>
            </Label>
            <UncontrolledTooltip target={"E-mail"}>E-mail</UncontrolledTooltip>
          </li>
        </ul>
      </AccordionBody>
    </AccordionItem>
  );
};

export default Notifications;
