import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/consultations/route";
const input = {
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "+2348000000000",
  date: "2099-12-10",
  time: "12:00",
  format: "virtual",
  privacy: true,
  website: "",
  token: "test-token",
};
const request = (body: unknown) =>
  new Request("http://localhost:3000/api/consultations", {
    method: "POST",
    body: JSON.stringify(body),
  });
test("API validates and fails honestly when unconfigured", async () => {
  assert.equal((await POST(request({}))).status, 400);
  assert.equal((await POST(request(input))).status, 503);
});
test("API rejects spam and propagates email errors and timeouts", async () => {
  const oldFetch = global.fetch;
  const oldEnv = { ...process.env };
  Object.assign(process.env, {
    TURNSTILE_SECRET_KEY: "test",
    RESEND_API_KEY: "re_test",
    CONSULTATION_FROM: "test@example.com",
    CONSULTATION_TO: "owner@example.com",
    NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
  });
  try {
    global.fetch = async () => Response.json({ success: false });
    assert.equal((await POST(request(input))).status, 403);
    let calls = 0;
    global.fetch = async () => {
      calls++;
      return calls === 1
        ? Response.json({
            success: true,
            hostname: "localhost",
            action: "consultation",
          })
        : Response.json(
            { name: "validation_error", message: "rejected" },
            { status: 422 }
          );
    };
    assert.equal((await POST(request(input))).status, 502);
    global.fetch = async () => {
      throw Error("timeout");
    };
    assert.equal((await POST(request(input))).status, 502);
    calls = 0;
    global.fetch = async () => {
      calls++;
      return calls === 1
        ? Response.json({
            success: true,
            hostname: "localhost",
            action: "consultation",
          })
        : Response.json({ id: "email-id" });
    };
    assert.equal((await POST(request(input))).status, 200);
  } finally {
    global.fetch = oldFetch;
    for (const key of Object.keys(process.env))
      if (!(key in oldEnv)) delete process.env[key];
    Object.assign(process.env, oldEnv);
  }
});
