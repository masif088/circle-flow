import "@/lib/firebase";
import { Href } from "@/constants";
import { useEffect, useState } from "react";
import { Button, CardBody, CardFooter, CardHeader, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { updateUser } from "@dataconnect/generated";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface EditProfileProps {
  user?: any;
  onRefresh?: () => void;
  isEdit?: boolean;
}

const EditProfile = ({ user, onRefresh, isEdit = true }: EditProfileProps) => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("0");
  const [aboutMe, setAboutMe] = useState("");
  const [role, setRole] = useState("Consumer");
  const [status, setStatus] = useState("Active");

  useEffect(() => {
    if (user) {
      setEmail(user.email || "");
      setCompany(user.company || "");
      setUsername(user.username || "");
      
      const nameParts = (user.name || "").split(" ");
      setFirstName(nameParts[0] || "");
      setLastName(nameParts.slice(1).join(" ") || "");

      setAddress(user.address || "");
      setCity(user.city || "");
      setPostalCode(user.postalCode || "");
      setCountry(user.country || "0");
      setAboutMe(user.aboutMe || "");
      setRole(user.role || "Consumer");
      setStatus(user.status || "Active");
    } else {
      setEmail("");
      setPassword("");
      setCompany("");
      setUsername("");
      setFirstName("");
      setLastName("");
      setAddress("");
      setCity("");
      setPostalCode("");
      setCountry("0");
      setAboutMe("");
      setRole("Consumer");
      setStatus("Active");
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();

    const finalEmail = isEdit ? user.email : email;
    if (!finalEmail) {
      toast.error("Email is required!");
      return;
    }

    let userId = user?.id;

    try {
      // Jika mode Add User (tambah user baru)
      if (!isEdit) {
        if (!password) {
          toast.error("Password is required for new users!");
          return;
        }

        // 1. Buat user di Firebase Authentication via API route (Admin SDK)
        const response = await fetch("/api/users/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: finalEmail,
            password: password,
            displayName: `${firstName} ${lastName}`.trim() || username,
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to create user in Firebase Auth");
        }

        userId = data.uid; // Dapatkan UID dari akun baru
      }

      if (!userId) {
        toast.error("User ID is missing!");
        return;
      }

      // 2. Simpan user ke SQL Connect (PostgreSQL)
      await updateUser({
        id: userId,
        email: finalEmail,
        username: username || user?.username || finalEmail.split("@")[0] || "user",
        company,
        name: `${firstName} ${lastName}`.trim(),
        address,
        city,
        postalCode,
        country,
        aboutMe,
        role,
        status,
      });

      if (isEdit) {
        toast.success("Profile updated successfully!");
        if (onRefresh) onRefresh();
        if (typeof window !== "undefined") {
          if (window.location.pathname.includes("user_profile")) {
            router.push("/users/user_profile");
          } else {
            router.push("/users/user_list");
          }
        }
      } else {
        toast.success("User added successfully!");
        router.push("/users/user_list");
      }
    } catch (err: any) {
      console.error("Error saving profile:", err);
      toast.error(err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <Col xl={isEdit ? "8" : "12"}>
      <Form className="card" onSubmit={handleUpdateProfile}>
        <CardHeader>
          <h5 className="card-title">{isEdit ? "Edit Profile" : "Add New User"}</h5>
          <div className="card-options">
            <a className="card-options-collapse" href={Href}>
              <i className="fe fe-chevron-up"></i>
            </a>
            <a className="card-options-remove" href={Href}>
              <i className="fe fe-x"></i>
            </a>
          </div>
        </CardHeader>
        <CardBody>
          <Row className="custom-input">
            <Col xxl="5" className="box-col-12">
              <FormGroup>
                <Label for="companyName">Company</Label>
                <Input
                  id="companyName"
                  placeholder="Company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </FormGroup>
            </Col>
            <Col sm="6" xxl="3" className="box-col-6">
              <FormGroup>
                <Label for="customUsername">Username</Label>
                <Input
                  id="customUsername"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </FormGroup>
            </Col>
            <Col sm="6" xxl="4" className="box-col-6">
              <FormGroup>
                <Label for="customEmail">Email Address</Label>
                <Input
                  type="email"
                  id="customEmail"
                  placeholder="Email"
                  value={isEdit ? user?.email || "" : email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isEdit}
                  required
                />
              </FormGroup>
            </Col>
            {!isEdit && (
              <Col sm="6" xxl="4" className="box-col-6">
                <FormGroup>
                  <Label for="customPassword">Password</Label>
                  <Input
                    type="password"
                    id="customPassword"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </FormGroup>
              </Col>
            )}
            <Col sm="6" md="6">
              <FormGroup>
                <Label for="customFirstName">First Name</Label>
                <Input
                  id="customFirstName"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </FormGroup>
            </Col>
            <Col sm="6" md="6">
              <FormGroup>
                <Label for="customLastName">Last Name</Label>
                <Input
                  id="customLastName"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </FormGroup>
            </Col>
            <Col md="12">
              <FormGroup>
                <Label for="customAddress">Address</Label>
                <Input
                  type="textarea"
                  id="customAddress"
                  rows={2.5}
                  placeholder="Home address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </FormGroup>
            </Col>
            <Col sm="4" className="box-col-4">
              <FormGroup>
                <Label for="customCity">City</Label>
                <Input
                  id="customCity"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </FormGroup>
            </Col>
            <Col sm="4" className="box-col-4">
              <FormGroup>
                <Label for="customPostalCode">Postal Code</Label>
                <Input
                  type="text"
                  id="customPostalCode"
                  placeholder="Postal code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                />
              </FormGroup>
            </Col>
            <Col sm="4" className="box-col-4">
              <FormGroup>
                <Label for="customCountry">Country</Label>
                <Input
                  type="select"
                  id="customCountry"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  <option value="0">--Select--</option>
                  <option value="Germany">Germany</option>
                  <option value="Canada">Canada</option>
                  <option value="USA">USA</option>
                  <option value="Australia">Australia</option>
                  <option value="Indonesia">Indonesia</option>
                </Input>
              </FormGroup>
            </Col>

            <Col sm="6">
              <FormGroup>
                <Label for="userRole">Role</Label>
                <Input
                  type="select"
                  id="userRole"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="Consumer">Consumer</option>
                  <option value="Admin">Admin</option>
                  <option value="Community Manager">Community Manager</option>
                  <option value="Content Editors">Content Editors</option>
                  <option value="Subscribers">Subscribers</option>
                  <option value="Translator">Translator</option>
                </Input>
              </FormGroup>
            </Col>
            <Col sm="6">
              <FormGroup>
                <Label for="userStatus">Status</Label>
                <Input
                  type="select"
                  id="userStatus"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                </Input>
              </FormGroup>
            </Col>

            <Col md="12">
              <FormGroup>
                <Label for="aboutMeDesc">About Me</Label>
                <Input
                  type="textarea"
                  id="aboutMeDesc"
                  rows={4}
                  placeholder="Enter your description"
                  value={aboutMe}
                  onChange={(e) => setAboutMe(e.target.value)}
                />
              </FormGroup>
            </Col>
          </Row>
        </CardBody>
        <CardFooter className="text-end">
          <Button color="primary" type="submit">
            {isEdit ? "Update Profile" : "Add User"}
          </Button>
        </CardFooter>
      </Form>
    </Col>
  );
};

export default EditProfile;
