import { Class, CopyText } from "@/constants";
import { IconMarkUpProps } from "@/types/icons";
import featherIcons from "feather-icons";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Button, Container, FormGroup, Input, Label, Row } from "reactstrap";

const IconMarkUp: React.FC<IconMarkUpProps> = ({ icon, iconTag, iconFClass }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (iconTag.iconTag !== "" && icon.icon !== "") {
      setOpen(true);
    }
  }, [iconTag.iconTag, icon.icon]);

  const buttonClick = async () => {
    await navigator.clipboard.writeText(iconTag.iconTag);
    toast.info("Code Copied to clipboard !", { position: "bottom-right", theme: "colored" });
  };

  return (
    <div className={`icon-hover-bottom p-fixed fa-fa-icon-show-div opecity-0 ${open ? "d-block" : "d-none"}`}>
      <Container fluid>
        <Row>
          <div className="icon-popup">
            <div className="close-icon" onClick={() => setOpen(false)}>
              <i className="icofont icofont-close"></i>
            </div>
            <div className="icon-first">
              {icon.feathericon && featherIcons.icons[icon.feathericon as keyof typeof featherIcons.icons] ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: featherIcons.icons[icon.feathericon as keyof typeof featherIcons.icons].toSvg({
                      class: "feather-icon",
                      width: 24,
                      height: 24,
                    }),
                  }}
                />
              ) : (
                <i id="icon_main" className={icon.icon}></i>
              )}
            </div>
            <div className="icon-class">
              <Label className="icon-title">{Class}</Label>
              <span id="fclass1">{iconFClass.iconFClass}</span>
            </div>
            <div className="icon-last icon-last">
              <Label className="icon-title">{"Markup"}</Label>
              <div className="form-group">
                <FormGroup>
                  <Input
                    type="text"
                    className="inp-val m-r-10"
                    defaultValue={iconTag.iconTag}
                    id="input_copy"
                    readOnly
                  />
                  <Button color="primary" className="notification" onClick={buttonClick}>
                    {CopyText}
                  </Button>
                </FormGroup>
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </div>
  );
};
export default IconMarkUp;
