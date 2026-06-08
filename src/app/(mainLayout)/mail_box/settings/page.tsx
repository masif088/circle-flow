"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Form,
  FormGroup,
  Input,
  Label,
  Row,
  Table,
} from "reactstrap";
import BreadCrumbs from "@/components/shared/breadCrumbs";

interface EmailAccount {
  id: string;
  label: string;
  provider: string;
  smtpHost: string;
  smtpPort: string;
  secure: boolean;
  username: string;
  password?: string;
  imapHost: string;
  imapPort: string;
  isDefault: boolean;
}

export default function MailBoxSettings() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [accounts, setAccounts] = useState<EmailAccount[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [label, setLabel] = useState("");
  const [provider, setProvider] = useState("smtp");
  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState("587");
  const [secure, setSecure] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [imapHost, setImapHost] = useState("");
  const [imapPort, setImapPort] = useState("993");

  // Load existing accounts
  useEffect(() => {
    async function loadAccounts() {
      if (!session?.user?.email) return;
      setLoading(true);
      try {
        const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
        if (!apiKey || apiKey === "your_firebase_api_key") {
          console.warn("Firebase not configured, loading mock accounts");
          setAccounts([
            {
              id: "mock-1",
              label: "Work Outlook",
              provider: "outlook",
              smtpHost: "",
              smtpPort: "",
              secure: true,
              username: "work@outlook.com",
              imapHost: "",
              imapPort: "",
              isDefault: true,
            },
            {
              id: "mock-2",
              label: "Personal Gmail",
              provider: "gmail",
              smtpHost: "",
              smtpPort: "",
              secure: true,
              username: "personal@gmail.com",
              imapHost: "",
              imapPort: "",
              isDefault: false,
            }
          ]);
          return;
        }

        const configDocRef = doc(db, "users", session.user.email, "settings", "email_config");
        const docSnap = await getDoc(configDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setAccounts(data.accounts || []);
        }
      } catch (err) {
        console.error("Error loading accounts:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAccounts();
  }, [session]);

  const resetForm = () => {
    setLabel("");
    setProvider("smtp");
    setSmtpHost("");
    setSmtpPort("587");
    setSecure(false);
    setUsername("");
    setPassword("");
    setImapHost("");
    setImapPort("993");
    setEditingId(null);
  };

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user?.email) {
      toast.error("You must be logged in to save settings.");
      return;
    }

    setSaving(true);
    try {
      let updatedAccounts = [...accounts];

      if (editingId) {
        // Edit existing
        updatedAccounts = updatedAccounts.map((acc) => {
          if (acc.id === editingId) {
            return {
              ...acc,
              label,
              provider,
              smtpHost: provider === "smtp" ? smtpHost : "",
              smtpPort: provider === "smtp" ? smtpPort : "",
              secure: provider === "smtp" ? secure : true,
              username,
              password: password || acc.password, // retain old password if left blank
              imapHost: provider === "smtp" ? imapHost : "",
              imapPort: provider === "smtp" ? imapPort : "",
            };
          }
          return acc;
        });
      } else {
        // Add new
        const newAccount: EmailAccount = {
          id: Date.now().toString(),
          label,
          provider,
          smtpHost: provider === "smtp" ? smtpHost : "",
          smtpPort: provider === "smtp" ? smtpPort : "",
          secure: provider === "smtp" ? secure : true,
          username,
          password,
          imapHost: provider === "smtp" ? imapHost : "",
          imapPort: provider === "smtp" ? imapPort : "",
          isDefault: accounts.length === 0, // make first account default
        };
        updatedAccounts.push(newAccount);
      }

      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (apiKey && apiKey !== "your_firebase_api_key") {
        const configDocRef = doc(db, "users", session.user.email, "settings", "email_config");
        await setDoc(configDocRef, { accounts: updatedAccounts }, { merge: true });
      }

      setAccounts(updatedAccounts);
      toast.success(editingId ? "Account updated successfully!" : "Account added successfully!");
      setShowAddForm(false);
      resetForm();
    } catch (err: any) {
      console.error("Failed to save account:", err);
      toast.error(err.message || "Failed to save configuration.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async (id: string) => {
    if (!confirm("Are you sure you want to remove this account?")) return;
    if (!session?.user?.email) return;

    try {
      const updatedAccounts = accounts.filter((acc) => acc.id !== id);
      
      // If we deleted the default, set default to the first remaining
      if (accounts.find((acc) => acc.id === id)?.isDefault && updatedAccounts.length > 0) {
        updatedAccounts[0].isDefault = true;
      }

      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (apiKey && apiKey !== "your_firebase_api_key") {
        const configDocRef = doc(db, "users", session.user.email, "settings", "email_config");
        await setDoc(configDocRef, { accounts: updatedAccounts });
      }

      setAccounts(updatedAccounts);
      toast.success("Account removed successfully!");
    } catch (err: any) {
      console.error("Failed to delete account:", err);
      toast.error(err.message || "Failed to delete account.");
    }
  };

  const handleSetDefault = async (id: string) => {
    if (!session?.user?.email) return;

    try {
      const updatedAccounts = accounts.map((acc) => ({
        ...acc,
        isDefault: acc.id === id,
      }));

      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (apiKey && apiKey !== "your_firebase_api_key") {
        const configDocRef = doc(db, "users", session.user.email, "settings", "email_config");
        await setDoc(configDocRef, { accounts: updatedAccounts });
      }

      setAccounts(updatedAccounts);
      toast.success("Default account updated!");
    } catch (err: any) {
      console.error("Failed to set default:", err);
      toast.error(err.message || "Failed to set default.");
    }
  };

  const handleEditClick = (account: EmailAccount) => {
    setEditingId(account.id);
    setLabel(account.label);
    setProvider(account.provider);
    setSmtpHost(account.smtpHost || "");
    setSmtpPort(account.smtpPort || "587");
    setSecure(!!account.secure);
    setUsername(account.username);
    setPassword(""); // Clear password field for security, update only if user types a new one
    setImapHost(account.imapHost || "");
    setImapPort(account.imapPort || "993");
    setShowAddForm(true);
  };

  return (
    <>
      <BreadCrumbs mainTitle="Email Settings" parent="Mail Box" />
      <Container fluid className="mt-4">
        <Row>
          <Col sm="12">
            <Card>
              <CardHeader className="pb-0 d-flex justify-content-between align-items-center">
                <div>
                  <h4>Connected Email Accounts</h4>
                  <span>Manage multiple SMTP, IMAP, Gmail, and Outlook connections.</span>
                </div>
                {!showAddForm && (
                  <Button color="primary" onClick={() => { resetForm(); setShowAddForm(true); }}>
                    Connect New Account
                  </Button>
                )}
              </CardHeader>
              <CardBody>
                {loading ? (
                  <div className="text-center p-5">Loading configurations...</div>
                ) : showAddForm ? (
                  <Card className="border">
                    <CardHeader className="pb-0 bg-light">
                      <h5>{editingId ? "Edit Connected Account" : "Connect Email Account"}</h5>
                    </CardHeader>
                    <CardBody>
                      <Form onSubmit={handleSaveAccount} className="theme-form">
                        <Row>
                          <Col md="6">
                            <FormGroup>
                              <Label className="col-form-label">Account Label</Label>
                              <Input
                                type="text"
                                placeholder="e.g. Work Email, Personal Gmail"
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                                required
                              />
                            </FormGroup>
                          </Col>
                          <Col md="6">
                            <FormGroup>
                              <Label className="col-form-label">Email Provider / Protocol</Label>
                              <Input
                                type="select"
                                value={provider}
                                onChange={(e) => setProvider(e.target.value)}
                              >
                                <option value="smtp">Custom SMTP / IMAP</option>
                                <option value="gmail">Google Gmail</option>
                                <option value="outlook">Microsoft Outlook</option>
                              </Input>
                            </FormGroup>
                          </Col>
                        </Row>

                        <Row>
                          <Col md={provider === "smtp" ? 6 : 12}>
                            <h6 className="mt-4 mb-3 text-primary">Outgoing Server Configuration (SMTP)</h6>
                            {provider === "smtp" && (
                              <>
                                <FormGroup>
                                  <Label className="col-form-label">SMTP Host</Label>
                                  <Input
                                    type="text"
                                    placeholder="smtp.example.com"
                                    value={smtpHost}
                                    onChange={(e) => setSmtpHost(e.target.value)}
                                    required={provider === "smtp"}
                                  />
                                </FormGroup>
                                <Row>
                                  <Col sm="6">
                                    <FormGroup>
                                      <Label className="col-form-label">SMTP Port</Label>
                                      <Input
                                        type="text"
                                        placeholder="587"
                                        value={smtpPort}
                                        onChange={(e) => setSmtpPort(e.target.value)}
                                        required={provider === "smtp"}
                                      />
                                    </FormGroup>
                                  </Col>
                                  <Col sm="6" className="d-flex align-items-center mt-4">
                                    <FormGroup check>
                                      <Label check>
                                        <Input
                                          type="checkbox"
                                          checked={secure}
                                          onChange={(e) => setSecure(e.target.checked)}
                                        />{" "}
                                        Use SSL/TLS (Port 465)
                                      </Label>
                                    </FormGroup>
                                  </Col>
                                </Row>
                              </>
                            )}
                            <FormGroup>
                              <Label className="col-form-label">
                                {provider === "smtp" ? "SMTP Username / Email" : `${provider === "gmail" ? "Gmail" : "Outlook"} Address`}
                              </Label>
                              <Input
                                type="email"
                                placeholder="user@example.com"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                              />
                            </FormGroup>
                            <FormGroup>
                              <Label className="col-form-label">
                                Password / App Password
                              </Label>
                              <Input
                                type="password"
                                placeholder={editingId ? "******** (leave blank to keep unchanged)" : "Password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required={!editingId}
                              />
                            </FormGroup>
                          </Col>

                          {provider === "smtp" && (
                            <Col md="6">
                              <h6 className="mt-4 mb-3 text-primary">Incoming Server Configuration (IMAP)</h6>
                              <FormGroup>
                                <Label className="col-form-label">IMAP Host</Label>
                                <Input
                                  type="text"
                                  placeholder="imap.example.com"
                                  value={imapHost}
                                  onChange={(e) => setImapHost(e.target.value)}
                                />
                              </FormGroup>
                              <FormGroup>
                                <Label className="col-form-label">IMAP Port</Label>
                                <Input
                                  type="text"
                                  placeholder="993"
                                  value={imapPort}
                                  onChange={(e) => setImapPort(e.target.value)}
                                />
                              </FormGroup>
                            </Col>
                          )}
                        </Row>

                        <div className="text-end mt-4">
                          <Button color="light" className="me-2" onClick={() => { setShowAddForm(false); resetForm(); }}>
                            Cancel
                          </Button>
                          <Button color="primary" type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Account"}
                          </Button>
                        </div>
                      </Form>
                    </CardBody>
                  </Card>
                ) : accounts.length === 0 ? (
                  <div className="text-center p-5 text-muted">
                    No email accounts configured. Click Connect New Account to add one.
                  </div>
                ) : (
                  <div className="table-responsive">
                    <Table className="align-middle">
                      <thead>
                        <tr>
                          <th>Label</th>
                          <th>Provider</th>
                          <th>Email Address</th>
                          <th>Connection Status</th>
                          <th>Default</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {accounts.map((account) => (
                          <tr key={account.id}>
                            <td>
                              <strong>{account.label}</strong>
                            </td>
                            <td>
                              <span className={`badge bg-${account.provider === "gmail" ? "danger" : account.provider === "outlook" ? "primary" : "secondary"}`}>
                                {account.provider.toUpperCase()}
                              </span>
                            </td>
                            <td>{account.username}</td>
                            <td>
                              <span className="badge bg-success">Connected</span>
                            </td>
                            <td>
                              {account.isDefault ? (
                                <span className="text-primary font-weight-bold">Primary</span>
                              ) : (
                                <Button size="sm" color="light" onClick={() => handleSetDefault(account.id)}>
                                  Set Primary
                                </Button>
                              )}
                            </td>
                            <td>
                              <Button size="sm" color="info" className="me-2 text-white" onClick={() => handleEditClick(account)}>
                                Edit
                              </Button>
                              <Button size="sm" color="danger" onClick={() => handleDeleteAccount(account.id)}>
                                Remove
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
