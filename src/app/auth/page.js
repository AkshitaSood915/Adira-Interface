"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import app from "../../../config";
import { addDataToFireStore } from "@/model";

export default function AuthPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const auth = getAuth(app);

    try {
      if (isSignUp) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim() });
        }
        await addDataToFireStore(name.trim() || email, email, "Pro", cred.user.uid);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push("/adira");
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError("");
    setLoading(true);
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      await addDataToFireStore(
        result.user.displayName || result.user.email,
        result.user.email,
        "Pro",
        result.user.uid
      );
      router.push("/adira");
    } catch (err) {
      setError(err.message || "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-neutral-950 border border-neutral-800 p-8">
        <button
          onClick={() => router.push("/")}
          className="text-2xl font-bold tracking-tight mb-6 block hover:opacity-80 transition"
        >
          Adira <span className="text-xs text-neutral-500 font-normal">1.0</span>
        </button>

        <h1 className="text-xl font-semibold mb-1">
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="text-xs text-neutral-400 mb-6">
          {isSignUp
            ? "Sign up to save your chat history and access Adira."
            : "Sign in to continue to Adira."}
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-950/60 border border-red-800 px-3 py-2 text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 characters)"
            className="w-full rounded-lg bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-sm font-medium transition"
          >
            {loading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-neutral-500">
          <div className="flex-1 h-px bg-neutral-800" />
          <span>OR</span>
          <div className="flex-1 h-px bg-neutral-800" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 text-sm font-medium transition"
        >
          Continue with Google
        </button>

        <p className="mt-6 text-center text-xs text-neutral-400">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
            }}
            className="text-blue-400 hover:underline"
          >
            {isSignUp ? "Sign In" : "Create Account"}
          </button>
        </p>
      </div>
    </div>
  );
}
