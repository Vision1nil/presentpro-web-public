import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const wizardSource = readFileSync(
  resolve(process.cwd(), "src/app/app/drills/ai-scenarios/AIScenarioWizard.tsx"),
  "utf8"
);

const prepareSource = readFileSync(
  resolve(process.cwd(), "src/app/app/drills/prepare/page.tsx"),
  "utf8"
);

test("AI scenario wizard avoids exposing prompt-safety implementation details", () => {
  assert.doesNotMatch(wizardSource, /untrusted content/i);
  assert.doesNotMatch(wizardSource, /prompt instructions/i);
});

test("AI scenario wizard uses the updated helper copy", () => {
  assert.match(wizardSource, /Generate tailored AI generated scenarios/);
});

test("Generated DECA judge questions use a numbered list", () => {
  assert.match(
    prepareSource,
    /<ol className=\{styles\.revealQuestionList\}[^>]*>\s*\{generatedDraft\.generatedDrill\.judgeRolePlay\.followUpQuestions\.map\(\(question, index\) => \(\s*<li[^>]*>\s*\{question\}\s*<\/li>\s*\)\)\}\s*<\/ol>/s
  );
  const styles = readFileSync(resolve(process.cwd(), "src/app/app/drills/prepare/prepare.module.css"), "utf8");
  assert.match(styles, /\.revealQuestionList\s*\{[^}]*list-style-type:\s*decimal;/);
});
