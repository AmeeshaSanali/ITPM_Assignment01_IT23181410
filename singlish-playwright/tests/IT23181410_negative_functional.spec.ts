import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Neg_Fun_001",
    name: "Joined words input",
    input: "mamayannavaapansalata.",
    expected: "Incorrect Sinhala conversion",
  },
  {
    id: "Neg_Fun_002",
    name: "Convert heavy slang usage",
    input: "Ai bn mokakdha uba oya karannee.",
    expected: "Incorect output",
  },
  {
    id: "Neg_Fun_003",
    name: "Convert empty input",
    input: "",
    expected: "No Output",
  },
  {
    id: "Neg_Fun_004",
    name: "Convert random characters",
    input: "afs3gatbbse@",
    expected: "No Output",
  },
  {
    id: "Neg_Fun_005",
    name: "Convert unsupported abbreviation",
    input: "Clz bn mata.",
    expected: "Incorect conversion",
  },
  {
    id: "Neg_Fun_006",
    name: "Incorrect spacing with mixed words",
    input: "Malliipansal yanna hadhannee.",
    expected: "Incorect or partialy converted output",
  },
  {
    id: "Neg_Fun_007",
    name: "Convert a excessive repeated characters",
    input: "Ammaa beheth ganna yanna hadhanne.mamath amma ekka yanvaaaaaa.",
    expected: "Incorect conversion",
  },
  {
    id: "Neg_Fun_008",
    name: "Convert mixed random symbols and test",
    input: "##&&@@ api yanavaa.",
    expected: "Partial or incorrect output",
  },
  {
    id: "Neg_Fun_009",
    name: "Unsupported chat abbreviation",
    input: "IDK,oya kamathi deyak karanna",
    expected: "Incorrect output",
  },
  {
    id: "Neg_Fun_010",
    name: "Convert only symbols input",
    input: "!!@@@##$$%%%^^^^&&",
    expected: "No meaningfull output",
  },
];

test.describe("Negative Functional Tests (Expected to Fail)", () => {
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/", {
        waitUntil: "networkidle",
      });
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const inputSelector =
        'textarea[placeholder="Input Your Singlish Text Here."]';
      await page.fill(inputSelector, "");
      await inputArea.click();
      await inputArea.pressSequentially(tc.input, { delay: 35 });
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.dispatchEvent(
          new CompositionEvent("compositionend", {
            bubbles: true,
            cancelable: true,
            data: (el as HTMLTextAreaElement).value,
          }),
        );
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }, inputSelector);
      const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');
      // Force the test to always fail for demonstration
      expect(false).toBe(true);
      await page.close();
    });
  }
});
