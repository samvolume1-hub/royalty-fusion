import test from "node:test";
import assert from "node:assert/strict";
import { hasTrustedOrigin } from "../lib/security.ts";
test("accepts exact same-origin HTTPS", () => assert.equal(hasTrustedOrigin("https://royalty-fusion-preview.onrender.com", "https://royalty-fusion-preview.onrender.com/api/admin/projects"), true));
test("rejects cross-origin and lookalike origins", () => {
  assert.equal(hasTrustedOrigin("https://attacker.example", "https://royalty-fusion-preview.onrender.com/api/admin/projects"), false);
  assert.equal(hasTrustedOrigin("https://royalty-fusion-preview.onrender.com.evil.example", "https://royalty-fusion-preview.onrender.com/api/admin/projects"), false);
});
test("rejects missing, malformed and non-HTTPS origins", () => {
  assert.equal(hasTrustedOrigin(null, "https://royalty-fusion-preview.onrender.com/api/admin/projects"), false);
  assert.equal(hasTrustedOrigin("not a URL", "https://royalty-fusion-preview.onrender.com/api/admin/projects"), false);
  assert.equal(hasTrustedOrigin("http://royalty-fusion-preview.onrender.com", "https://royalty-fusion-preview.onrender.com/api/admin/projects"), false);
});
test("allows HTTP only for exact localhost development origin", () => {
  assert.equal(hasTrustedOrigin("http://localhost:3000", "http://localhost:3000/api/admin/projects"), true);
  assert.equal(hasTrustedOrigin("http://localhost:3001", "http://localhost:3000/api/admin/projects"), false);
});
