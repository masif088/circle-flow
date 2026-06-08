import { CreateAccount, OrCreateAccount, SignInWith } from "@/constants";
import { SocialLinksProp } from "@/types/authentication";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const SocialLinks: React.FC<SocialLinksProp> = ({ logtext, btntext, register }) => {
  const router = useRouter();

  const handleGoogleLogin = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (!apiKey || apiKey === "your_firebase_api_key") {
        // Fallback for development mode
        const result = await signIn("credentials", {
          idToken: "firebase-mock-token",
          redirect: false,
          callbackUrl: "/dashboard/default",
        });
        if (result?.ok) {
          toast.success("Successfully logged in with Google (Fallback dev mode)!");
          router.push("/dashboard/default");
        } else {
          toast.error("Failed to authenticate.");
        }
        return;
      }

      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const user = userCredential.user;

      // Save user info to Firestore with uid as document key
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || "Google User",
        photoURL: user.photoURL || "",
        lastLogin: new Date().toISOString(),
      }, { merge: true });

      const idToken = await user.getIdToken();

      const result = await signIn("credentials", {
        idToken,
        redirect: false,
        callbackUrl: "/dashboard/default",
      });

      if (result?.ok) {
        toast.success("Successfully logged in with Google!");
        router.push("/dashboard/default");
      } else {
        toast.error("Failed to establish session.");
      }
    } catch (error: any) {
      console.error("Google Login Error:", error);
      toast.error(error.message || "Failed to authenticate with Google.");
    }
  };

  return (
    <Fragment>
      <h6 className="text-muted mt-4 or">{register ? OrCreateAccount : SignInWith}</h6>
      <div className="social mt-4">
        <div className="btn-showcase d-flex justify-content-center">
          <button type="button" onClick={handleGoogleLogin} className="btn btn-light w-100 py-2 d-flex align-items-center justify-content-center gap-2">
            <i className="fa fa-google"></i> Google
          </button>
        </div>
      </div>
      <p className="mt-4 mb-0 text-center">
        {logtext ? logtext : "Don't have account?"}
        {!logtext && !btntext ? (
          <Link className="ms-2" href={`register_simple`}>
            {CreateAccount}
          </Link>
        ) : (
          <Link href={`auth/login`} className="ms-2">
            {btntext}
          </Link>
        )}
      </p>
    </Fragment>
  );
};
export default SocialLinks;
