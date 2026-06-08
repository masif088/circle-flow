import { ComposeMessage, Href, SaveAsDraft, Send } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addNewEmail, setComposeEmail, setEmailValidation } from "@/redux/reducers/MailBoxSlice";
import { AddNewEmailInterFace } from "@/types/mailBox";
import Link from "next/link";
import { useState, useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import SimpleMdeReact from "react-simplemde-editor";
import {
  Button,
  Col,
  Form,
  FormGroup,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Row,
} from "reactstrap";
import EmailSubInput from "./EmailSubInput";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

const ComposeEmailModal = () => {
  const [ccShow, setCcShow] = useState(false);
  const [bccShow, setBccShow] = useState(false);
  const [editorValue, setEditorValue] = useState("");
  const { composeEmail, emailValidation } = useAppSelector((state) => state.mailBox);
  const dispatch = useAppDispatch();
  const { data: session } = useSession();
  const [accounts, setAccounts] = useState<any[]>([]);
  const [selectedFromEmail, setSelectedFromEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddNewEmailInterFace>();

  useEffect(() => {
    async function loadAccounts() {
      if (!session?.user?.email) return;
      try {
        const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
        if (!apiKey || apiKey === "your_firebase_api_key") {
          setAccounts([
            { username: "work@outlook.com", label: "Work Outlook", isDefault: true },
            { username: "personal@gmail.com", label: "Personal Gmail", isDefault: false },
          ]);
          setSelectedFromEmail("work@outlook.com");
          return;
        }

        const configDocRef = doc(db, "users", session.user.email, "settings", "email_config");
        const docSnap = await getDoc(configDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          const accs = data.accounts || [];
          setAccounts(accs);
          const defaultAcc = accs.find((a: any) => a.isDefault) || accs[0];
          if (defaultAcc) {
            setSelectedFromEmail(defaultAcc.username);
          }
        }
      } catch (err) {
        console.error("Error loading accounts in compose modal:", err);
      }
    }
    if (composeEmail) {
      loadAccounts();
    }
  }, [session, composeEmail]);

  const onSubmitForm: SubmitHandler<AddNewEmailInterFace> = async (data) => {
    const emailData = {
      ...data,
      emailContent: editorValue,
    };

    dispatch(addNewEmail(emailData));
    dispatch(setEmailValidation(false));
    dispatch(setComposeEmail(false));
    setEditorValue("");
    reset();

    const toastId = toast.loading("Sending email...");
    try {
      const response = await fetch("/api/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: emailData.userEmail,
          subject: emailData.subject,
          text: emailData.emailContent || "",
          html: `<p>${(emailData.emailContent || "").replace(/\n/g, "<br>")}</p>`,
          fromEmail: selectedFromEmail,
        }),
      });

      const resData = await response.json();

      if (response.ok) {
        if (resData.simulated) {
          toast.update(toastId, {
            render: "Simulated send successfully! (Setup SMTP in Settings for real sending)",
            type: "info",
            isLoading: false,
            autoClose: 5000,
          });
        } else {
          toast.update(toastId, {
            render: "Email sent successfully!",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
        }
      } else {
        throw new Error(resData.error || "Failed to send email");
      }
    } catch (err: any) {
      console.error(err);
      toast.update(toastId, {
        render: `Failed to send email: ${err.message || "Unknown error"}`,
        type: "error",
        isLoading: false,
        autoClose: 5000,
      });
    }
  };

  return (
    <Modal isOpen={composeEmail} className={`${composeEmail ? "show" : ""}`} size="lg" id="compose_mail">
      <ModalHeader toggle={() => dispatch(setComposeEmail(false))}> {ComposeMessage} </ModalHeader>
      <ModalBody className="compose-modal">
        <Form className="form-bookmark needs-validation" onSubmit={handleSubmit(onSubmitForm)}>
          <FormGroup>
            <Row>
              <Col sm="2">
                <Label className="col-form-label" htmlFor="composeFrom">
                  From :
                </Label>
              </Col>
              <Col sm="10">
                <Input
                  id="composeFrom"
                  type="select"
                  value={selectedFromEmail}
                  onChange={(e) => setSelectedFromEmail(e.target.value)}
                >
                  {accounts.map((acc) => (
                    <option key={acc.id || acc.username} value={acc.username}>
                      {acc.label} ({acc.username}) {acc.isDefault ? " [Primary]" : ""}
                    </option>
                  ))}
                </Input>
              </Col>
            </Row>
          </FormGroup>
          <FormGroup>
            <Row>
              <Col sm="2">
                <Label className="col-form-label" htmlFor="composeTo" check>
                  To :
                </Label>
              </Col>
              <Col sm="10">
                <Input
                  className={`${emailValidation && `${errors.userEmail ? "is-invalid" : "is-valid"}`}`}
                  type="email"
                  {...register("userEmail", { required: true })}
                  autoComplete="off"
                />
                <div className="add-bcc">
                  <div className="d-flex gap-2">
                    <Link className="btn" href={Href} onClick={() => setCcShow(!ccShow)}>
                      Cc
                    </Link>
                    <Link className="btn" href={Href} onClick={() => setBccShow(!bccShow)}>
                      Bcc
                    </Link>
                  </div>
                </div>
              </Col>
            </Row>
          </FormGroup>
          <EmailSubInput ccShow={ccShow} bccShow={bccShow} />
          <FormGroup>
            <Row>
              <Col sm="2">
                <Label className="col-form-label" for="composeSubject" check>
                  Subject :
                </Label>
              </Col>
              <Col sm="10">
                <input
                  className={`form-control ${emailValidation && `${errors.subject ? "is-invalid" : "is-valid"}`}`}
                  type="textarea"
                  {...register("subject", { required: true })}
                  autoComplete="off"
                />
              </Col>
            </Row>
          </FormGroup>
          <div className="toolbar-box border-0">
            <div id="editor">
              <SimpleMdeReact
                id="editor_container"
                placeholder="Enter Your Messages..."
                options={{ autofocus: true, spellChecker: false }}
                value={editorValue}
                onChange={(value) => setEditorValue(value)}
              />
            </div>
          </div>
          <Row className="mb-3 align-items-center g-1">
            <Col lg="2">
              <Label className="col-form-label" for="formFileMultiple">
                Attachments :
              </Label>
            </Col>
            <Col lg="10">
              <Input id="formFileMultiple" type="file" multiple />
            </Col>
          </Row>
          <ModalFooter>
            <Button color="light" onClick={() => dispatch(setComposeEmail(false))}>
              {SaveAsDraft}
            </Button>
            <Button color="primary" type="submit" onClick={() => dispatch(setEmailValidation(true))}>
              {Send}
            </Button>
          </ModalFooter>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default ComposeEmailModal;
