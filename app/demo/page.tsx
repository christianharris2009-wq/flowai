"use client";

import Link from "next/link";

export default function DemoPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#07162b",
        color: "white",
        padding: "40px 24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "700px", margin: "auto" }}>
        <Link
          href="/"
          style={{ color: "#00d4ff", fontWeight: "bold" }}
        >
          ← Back to FlowAI
        </Link>

        <p
          style={{
            marginTop: "60px",
            color: "#00d4ff",
            letterSpacing: "2px",
            fontWeight: "bold",
          }}
        >
          BOOK A FREE DEMO
        </p>

        <h1 style={{ fontSize: "48px", margin: "16px 0" }}>
          See FlowAI in action.
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#a8c4e5",
            lineHeight: "1.6",
          }}
        >
          Tell us about your roofing company and we'll
          show you how FlowAI can answer calls, qualify
          homeowners, and book more roofing estimates.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Demo test successful! No information has been sent yet.");
          }}
          style={{
            marginTop: "40px",
            background: "#102747",
            padding: "32px",
            borderRadius: "18px",
          }}
        >
          {[
            { label: "Your Name", type: "text" },
            { label: "Company Name", type: "text" },
            { label: "Email Address", type: "email" },
            { label: "Phone Number", type: "tel" },
          ].map((field) => (
            <label
              key={field.label}
              style={{
                display: "block",
                marginBottom: "20px",
                fontWeight: "bold",
              }}
            >
              {field.label}
              <input
                type={field.type}
                placeholder={field.label}
                required
                style={{
                  display: "block",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "16px",
                  marginTop: "10px",
                  background: "#091a30",
                  border: "1px solid #385575",
                  borderRadius: "8px",
                  color: "white",
                  fontSize: "16px",
                }}
              />
            </label>
          ))}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "18px",
              border: "none",
              borderRadius: "8px",
              background: "#2867ed",
              color: "white",
              fontSize: "17px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Request My Free Demo →
          </button>
        </form>
      </div>
    </main>
  );
}
