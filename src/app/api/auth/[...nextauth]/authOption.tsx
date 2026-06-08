import { NextAuthOptions, User } from "next-auth";
import Github from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import isEqual from "lodash/isEqual";

export const authoption: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "development-secret-fallback-key-circle-flow",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/login",
    signOut: "/auth/login",
  },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        idToken: { label: "ID Token", type: "text" },
      },
      async authorize(credentials) {
        if (credentials?.idToken) {
          try {
            const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
            if (!apiKey || apiKey === "your_firebase_api_key") {
              console.warn("Firebase API key not configured, using fallback auth");
              return { id: "firebase-mock-id", email: "firebase-mock@example.com", name: "Firebase Mock User" } as User;
            }

            const useEmulators = process.env.NEXT_PUBLIC_USE_EMULATORS === "true";
            const url = useEmulators
              ? `http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`
              : `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`;

            const response = await fetch(
              url,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ idToken: credentials.idToken }),
              }
            );

            if (!response.ok) {
              console.error("Firebase token verification failed. Response status:", response.status);
              return null;
            }

            const data = await response.json();
            const firebaseUser = data.users?.[0];

            if (firebaseUser) {
              return {
                id: firebaseUser.localId,
                email: firebaseUser.email,
                name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Firebase User",
                image: firebaseUser.photoUrl,
              } as User;
            }
          } catch (error) {
            console.error("Error in NextAuth Firebase authorize:", error);
          }
          return null;
        }

        const user = {
          email: "Test@gmail.com",
          password: "test123",
        };

        if (
          credentials &&
          isEqual(user, {
            email: credentials.email,
            password: credentials.password,
          })
        ) {
          return { ...user, id: "1" } as User;
        }
        return null;
      },
    }),
    Github({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.uid = user.id;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.uid;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      return url.startsWith(baseUrl) ? url : baseUrl;
    },
  },
  debug: true,
};
