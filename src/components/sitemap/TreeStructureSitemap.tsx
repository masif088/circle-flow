import { Href } from "@/constants";
import { NestedMenu } from "@/data/Sitemap";
import Link from "next/link";
import { Card, CardBody, Col } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const TreeStructureSitemap = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title="Tree Structure Sitemap" />
        <CardBody className="horizontal-sitemap">
          <ul className="main-site">
            <li>
              <Link className="main-root" href={Href}>
                Home
              </Link>
              <ul className="tier-1 custom-scrollbar">
                {NestedMenu.map((item, index) => (
                  <li key={index}>
                    <Link href={Href}>{item.title}</Link>
                    {item.children && (
                      <ul className={`tier-${item.children[0]?.children ? "2" : "2"}`}>
                        {item.children.map((child, childIndex) => (
                          <li key={childIndex}>
                            <Link href={Href}>{child.title}</Link>
                            {child.children && (
                              <ul className="tier-3">
                                {child.children.map((subChild, subIndex) => (
                                  <li key={subIndex}>
                                    <Link href={Href}>{subChild.title}</Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};
export default TreeStructureSitemap;
