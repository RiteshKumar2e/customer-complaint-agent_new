import { escapeHtml, formatMessageText } from "../utils/formatChat";

test("HTML in a message is shown as text, not rendered", () => {
  const out = formatMessageText('<img src=x onerror="alert(1)"><script>alert(2)</script>');
  expect(out).not.toMatch(/<img|<script/i);
  expect(out).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");

  const box = document.createElement("div");
  box.innerHTML = out;
  expect(box.querySelector("img, script")).toBeNull();
});

test("markdown formatting still works", () => {
  expect(formatMessageText("**Bold** and *it* and `x<1`")).toBe(
    "<strong>Bold</strong> and <em>it</em> and <code>x&lt;1</code>",
  );
  expect(formatMessageText("a\nb")).toBe("a<br>b");
  expect(formatMessageText("")).toBe("");
});

test("escapeHtml covers all special characters", () => {
  expect(escapeHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;");
});
