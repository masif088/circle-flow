import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href, ImagePath } from "@/constants";
import { CardHeaderData, NavSectionItem } from "@/data/bonusUi/Scrollspy";
import Image from "next/image";
import { useState } from "react";
import { Element, Link } from "react-scroll";
import {
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Nav,
  Navbar,
  NavbarBrand,
  NavItem,
} from "reactstrap";

const NavbarScrollSpy = () => {
  const [dropdownOpen, setDropdownOpen] = useState<{ [key: string]: boolean }>({});
  const [activeSection, setActiveSection] = useState<string>("scrollspyHeading1");

  const toggleDropdown = (id: string) => {
    setDropdownOpen((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const isDropdownSectionActive = (childrenIds: string[] = []) => childrenIds.includes(activeSection);

  const handleSetActive = (id: string) => {
    setActiveSection(id);

    NavSectionItem.forEach((section) => {
      if (section.dropdown && section.children?.some((child) => child.id === id)) {
        setDropdownOpen((prev) => ({ ...prev, [section.id || ""]: false }));
      }
    });
  };

  return (
    <Col xs="12">
      <CommonCardWrapper heading={CardHeaderData.NavbarScrollspy} bodyClass="navbar-scrollspy">
        <Navbar className="bg-body-tertiary px-3 mb-3" id="navbar-scrollspy1">
          <NavbarBrand to={Href}>
            <Image
              className="img-fluid for-light"
              src={`${ImagePath}/logo/logo.png`}
              alt="logo"
              width={100}
              height={100}
              unoptimized
            />
            <Image
              className="img-fluid for-dark"
              src={`${ImagePath}/logo/logo_dark.png`}
              alt="logo"
              width={100}
              height={100}
              unoptimized
            />
          </NavbarBrand>
          <Nav pills>
            {NavSectionItem.map((section) =>
              section.dropdown ? (
                <Dropdown
                  inNavbar
                  nav
                  key={section.id}
                  isOpen={dropdownOpen[section.id || ""] || false}
                  toggle={() => toggleDropdown(section.id || "")}
                >
                  <DropdownToggle
                    nav
                    caret
                    className={isDropdownSectionActive(section.children?.map((c) => c.id || "")) ? "active" : ""}
                  >
                    {section.title}
                  </DropdownToggle>
                  <DropdownMenu>
                    {section.children?.map((child) => (
                      <DropdownItem tag="div" key={child.id}>
                        <Link
                          to={child.id || Href}
                          spy={true}
                          smooth={true}
                          duration={300}
                          containerId="scroll-container"
                          className={`dropdown-item ${activeSection === child.id ? "active" : ""}`}
                          activeClass="active"
                          onSetActive={handleSetActive}
                        >
                          {child.title}
                        </Link>
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              ) : (
                <NavItem key={section.id}>
                  <Link
                    to={section.id || Href}
                    spy={true}
                    smooth={true}
                    offset={-50}
                    duration={300}
                    containerId="scroll-container"
                    className={`nav-link`}
                    onSetActive={handleSetActive}
                  >
                    {section.title}
                  </Link>
                </NavItem>
              )
            )}
          </Nav>
        </Navbar>

        <div id="scroll-container" className="scrollspy-example bg-body-tertiary p-3 rounded-2 custom-scrollbar">
          {NavSectionItem.map((section) =>
            section.dropdown && section.children ? (
              section.children.map((child) => (
                <Element id={child.id} key={child.id} name={child.id || ""}>
                  <h6>{child.title}</h6>
                  <p className="mb-3">{child.content}</p>
                </Element>
              ))
            ) : (
              <Element id={section.id} key={section.id} name={section.id || ""}>
                <h6>{section.title}</h6>
                <p className="mb-3">{section.content}</p>
              </Element>
            )
          )}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default NavbarScrollSpy;
