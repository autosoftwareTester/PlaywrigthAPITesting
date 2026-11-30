---
name: test-script-processing
description: Create Playwright test scripts from QA test-plan scenarios and keep them aligned with repository conventions
---

# Test Script Processing

Use this skill to turn a test-plan scenario into an executable Playwright test.

## Steps for creating test scripts

1. **Read the source scenario**
   - Open the referenced test plan and the named scenario.
   - Read the preconditions, ordered steps, and every `expect` result.
   - Do not add behavior that is not described by the scenario.

2. **Choose the target file and test type**
   - Place web tests under `tests/web-tests/` and API tests under `tests/api-tests/`.
   - Use the file name specified by the test plan when it is provided.
   - Keep one coherent scenario or feature in each `*.spec.ts` file.
   - Add the `// spec:` and `// seed:` comments before imports when both paths are known.

3. **Prepare isolated test state**
   - Start web tests with a fresh browser context and navigate to the application explicitly.
   - Use `tests/seed.spec.ts` only as the documented starting page or setup reference.
   - Do not reuse state from another test unless the scenario intentionally requires it.
   - Keep credentials and test data in variables or existing project data sources; do not add secrets to source code.

4. **Implement the scenario in order**
   - Add a `test.describe()` block for the feature area.
   - Create one `test()` per scenario and name it exactly as the scenario heading.
   - Translate each action in the plan into a Playwright action.
   - Use accessible Playwright locators first, such as role and label locators.
   - Fall back to stable application attributes such as `data-test` only when a role or label is unavailable.
   - Preserve the plan's numbered steps as concise comments.

5. **Add assertions for every expected result**
   - Add a Playwright `expect()` immediately after the action that should produce the result.
   - Verify navigation and page state with `toHaveURL()`, headings, visible elements, counts, text, or values.
   - Use exact assertions for stable contracts and regular expressions only when the plan allows a flexible match.
   - Assert negative outcomes when the plan requires them, such as preventing inventory navigation.

6. **Follow project conventions**
   - Import `test` and `expect` from `@playwright/test`.
   - Use existing page helpers or API factories when the repository already provides them.
   - Use one scenario per test; do not combine unrelated scenarios in one test.
   - Leave an existing failing or unspecified API contract as `test.fixme()` rather than inventing endpoints or assertions.

7. **Run the targeted test**
   - Run `npx playwright test <test-file> --project=web` for a web test.
   - Run `npx playwright test <test-file> --project=api` for an API test.
   - Inspect the HTML report or failed trace if a test fails.

8. **Fix only evidence-backed failures**
   - Check whether the failure is a wrong locator, missing wait, incorrect assertion, application defect, or setup issue.
   - Re-run the same targeted test after a fix.
   - Do not weaken assertions or skip tests to make a failing script pass.

9. **Complete the verification**
   - Confirm the test file compiles and runs successfully.
   - Confirm the test contains all scenario steps and expected results.
   - Confirm no unrelated files or source behavior were changed.
