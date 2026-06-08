import "@/lib/firebase";
import { Href } from "@/constants";
import { LanguagesItem } from "@/data/Users";
import { Button, Card, CardBody, CardHeader, Col, FormGroup, FormText, Input, Label, Row } from "reactstrap";
import { useEffect, useState } from "react";
import { updateUser } from "@dataconnect/generated";
import { toast } from "react-toastify";

interface SettingsProps {
  user?: any;
  onRefresh?: () => void;
}

const Settings = ({ user, onRefresh }: SettingsProps) => {
  const [reminders, setReminders] = useState(false);
  const [language, setLanguage] = useState("");
  const [recentActivity, setRecentActivity] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [postNotifications, setPostNotifications] = useState(false);

  useEffect(() => {
    if (user) {
      setReminders(!!user.reminders);
      setLanguage(user.language || "");
      setRecentActivity(!!user.recentActivity);
      setTwoFactor(!!user.twoFactor);
      setPostNotifications(!!user.postNotifications);
    }
  }, [user]);

  const handleToggle = async (field: string, currentValue: boolean, setter: (val: boolean) => void) => {
    if (!user?.id) return;
    const newValue = !currentValue;
    setter(newValue);
    try {
      await updateUser({
        id: user.id,
        email: user.email || "",
        username: user.username || user.email?.split("@")[0] || "user",
        [field]: newValue,
      });
      toast.success(`${field.replace(/([A-Z])/g, ' $1')} updated!`);
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error(`Failed to update ${field}:`, error);
      setter(currentValue); // Revert on failure
      toast.error("Failed to update setting");
    }
  };

  const handleLanguageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user?.id) return;
    const newValue = e.target.value;
    setLanguage(newValue);
    try {
      await updateUser({
        id: user.id,
        email: user.email || "",
        username: user.username || user.email?.split("@")[0] || "user",
        language: newValue,
      });
      toast.success("Language preference updated!");
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Failed to update language:", error);
      toast.error("Failed to update language preference");
    }
  };

  return (
    <Card>
      <CardHeader>
        <h5>Settings</h5>
      </CardHeader>
      <CardBody className="setting-wrapper">
        <Row className="g-md-3 g-2">
          <Col md={3}>
            <Label className="form-label mb-0">Reminders</Label>
          </Col>
          <Col sm={9}>
            <FormGroup check inline className="form-check form-switch form-check-inline">
              <Input
                className="form-check-input switch-primary check-size"
                type="switch"
                id="reminders-switch"
                checked={reminders}
                onChange={() => handleToggle("reminders", reminders, setReminders)}
              />
              <FormText>
                <i data-feather="info"></i>To stay on top of crucial tasks and deadlines, set up alerts and notifications.
              </FormText>
            </FormGroup>
          </Col>
        </Row>

        <Row className="g-md-3 g-2">
          <Col md={3}>
            <Label className="form-label mb-0">Select Language</Label>
          </Col>
          <Col sm={9}>
            <Input type="select" className="form-select" value={language} onChange={handleLanguageChange}>
              <option value="">Select your language</option>
              {LanguagesItem.map((lang) => (
                <option key={lang.value} value={lang.label}>
                  {lang.label}
                </option>
              ))}
            </Input>
          </Col>
        </Row>

        <Row className="g-md-3 g-2">
          <Col md={3}>
            <Label className="form-label mb-0">Recent Activity </Label>
          </Col>
          <Col md={9}>
            <FormGroup check inline className="form-check form-switch form-check-inline">
              <Input
                className="form-check-input switch-primary check-size"
                type="switch"
                id="recent-activity-switch"
                checked={recentActivity}
                onChange={() => handleToggle("recentActivity", recentActivity, setRecentActivity)}
              />
              <FormText>
                <i data-feather="info"></i>See a history of your most recent platform interactions and actions.
              </FormText>
            </FormGroup>
          </Col>
        </Row>

        <Row className="g-md-3 g-2">
          <Col md={3}>
            <Label className="form-label mb-0">Two-factor Authentications</Label>
          </Col>
          <Col md={9}>
            <FormGroup check inline className="form-check form-switch form-check-inline">
              <Input
                className="form-check-input switch-primary check-size"
                type="switch"
                id="two-factor-switch"
                checked={twoFactor}
                onChange={() => handleToggle("twoFactor", twoFactor, setTwoFactor)}
              />
              <FormText>
                <i data-feather="info"></i>By enabling an extra step of verification during login, you can improve account security.
              </FormText>
            </FormGroup>
          </Col>
        </Row>

        <Row className="g-md-3 g-2">
          <Col md={3}>
            <Label className="form-label mb-0">Post Notifications</Label>
          </Col>
          <Col md={9}>
            <FormGroup check inline className="form-check form-switch form-check-inline">
              <Input
                className="form-check-input switch-primary check-size"
                type="switch"
                id="post-notifications-switch"
                checked={postNotifications}
                onChange={() => handleToggle("postNotifications", postNotifications, setPostNotifications)}
              />
              <FormText>
                <i data-feather="info"></i>Control and personalise the platform&apos;s alerts for new content and updates.
              </FormText>
            </FormGroup>
          </Col>
        </Row>

        <Row className="g-md-3 g-2">
          <Col md={3}>
            <Label className="form-label mb-0">Remove Accounts</Label>
          </Col>
          <Col md={9}>
            <FormGroup check inline className="form-check form-switch form-check-inline">
              <Input className="form-check-input switch-primary check-size" type="switch" id="remove-accounts-switch" />
              <FormText>
                <i data-feather="info"></i>Permanently remove your account and all related information from the platform.
              </FormText>
            </FormGroup>
            <div className="common-flex mt-3">
              <Button color="light" className="btn button-light-danger disabled" href={Href} role="button">
                Disable Account
              </Button>
              <Button color="danger" href={Href} role="button">
                Delete Account
              </Button>
            </div>
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default Settings;
