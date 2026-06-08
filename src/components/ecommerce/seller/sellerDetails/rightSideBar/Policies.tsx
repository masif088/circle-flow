import { YourContent } from "@/constants";
import dynamic from "next/dynamic";
import { AccordionBody, AccordionHeader, AccordionItem, Button, Label } from "reactstrap";
const SimpleMdeReact = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

const Policies = () => {
  return (
    <AccordionItem>
      <AccordionHeader targetId="4">Policies</AccordionHeader>
      <AccordionBody accordionId="4">
        <ul className="policies-wrapper">
          <li>
            <Label>Return and Refund Policy</Label>
            <SimpleMdeReact placeholder={YourContent} options={{ autofocus: true, spellChecker: false }} />
          </li>
          <li>
            <Label>Shipping Policy</Label>
            <SimpleMdeReact placeholder={YourContent} options={{ autofocus: true, spellChecker: false }} />
          </li>
          <li>
            <Label>Contact &amp; Support</Label>
            <SimpleMdeReact placeholder={YourContent} options={{ autofocus: true, spellChecker: false }} />
          </li>
        </ul>
        <Button color="primary">Update </Button>
      </AccordionBody>
    </AccordionItem>
  );
};

export default Policies;
