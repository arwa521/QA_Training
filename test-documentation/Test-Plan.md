# Test Plan – QA_Training Project

## 1. Project Overview

| Item | Details |
|---|---|
| Project Name | QA_Training |
| Application Under Test | SauceDemo |
| Application URL | https://www.saucedemo.com/ |
| Testing Framework | Playwright |
| Programming Language | JavaScript |
| Test Types | Manual Testing & Automation Testing |

This project aims to verify the main functionalities of the SauceDemo e-commerce application through UI Automation Testing and API Testing.

API testing is performed using external practice APIs:
- JSONPlaceholder
- ReqRes

## 2. Test Objectives

The main objectives are:

- Verify that users can log in successfully.
- Verify product listing and product interactions.
- Verify shopping cart functionality.
- Verify the checkout process.
- Validate API responses and HTTP status codes.
- Ensure compatibility across different browsers.
- Detect, document, and report defects.
- Verify that existing functionalities continue working after changes.
- Evaluate the reliability and stability of automated tests.

## 3. Scope of Testing

### 3.1 In Scope

The following functionalities are included:

**Login**
- Valid login credentials.
- Invalid login credentials.
- Locked user login.
- Empty username and password fields.

**Products**
- Products page visibility.
- Product count validation.
- Adding products to the cart.
- Removing products from the cart.
- Opening the shopping cart.

**Shopping Cart**
- Cart item visibility.
- Cart item count.
- Proceeding to checkout.

**Checkout**
- Entering customer information.
- Validating checkout data.
- Completing the checkout process.
- Canceling the checkout process.

**API Testing**
- GET requests.
- POST requests.
- PUT requests.
- DELETE requests.
- Response status validation.
- Response body validation.
- Negative test cases.
- API error handling.

API testing covers JSONPlaceholder and ReqRes practice endpoints.

### 3.2 Out of Scope

The following areas are not included in the current testing scope:

- Real payment gateway integration.
- Actual financial transactions.
- Production infrastructure testing.
- Full security penetration testing.
- Load and stress testing.
- Testing on every possible browser and device combination.

## 4. Test Strategy

The project uses the following testing approaches:

### Manual Testing

Manual testing activities are included in the project scope and documentation. Full manual testing practice will be performed separately.

Planned activities include:
- Exploratory Testing.
- Functional Testing.
- Negative Testing.
- Test Case Design.

### Automation Testing
- UI Automation using Playwright.
- Page Object Model (POM).
- Fixtures and reusable components.
- Data-driven testing.
- Test Data Management.
- API Automation Testing.
- Automated assertions and validations.

### Cross-Browser Testing

Automated tests are executed on:

- Chromium.
- Firefox.
- WebKit.

Cross-browser execution is performed using GitHub Actions on Ubuntu.

### Continuous Integration
- GitHub Actions.
- Automatic test execution on push and pull requests.
- Manual workflow execution.
- Separate browser test jobs.
- HTML test report generation.
- Test report artifact storage.

## 5. Test Environment

| Component | Configuration |
|---|---|
| Operating System | Windows (Local) / Ubuntu (CI) |
| Programming Language | JavaScript |
| Runtime | Node.js 22 |
| Automation Framework | Playwright |
| Playwright Version | 1.65.2 |
| Code Editor | Visual Studio Code |
| Browsers | Chromium, Firefox, WebKit |
| Version Control | Git & GitHub |
| CI Tool | GitHub Actions |
| Test Reporting | Playwright HTML Report |

## 6. Test Data

The project uses predefined test accounts and generated checkout information.

Examples include:

- Valid user credentials.
- Invalid user credentials.
- Locked user credentials.
- Checkout customer information.
- API request payloads.

Test data is managed through reusable files and data factories to improve maintainability and test independence.

## 7. Entry Criteria

Testing can begin when:

- The application or API endpoint is accessible.
- The test environment is configured.
- Required dependencies are installed.
- Test data is available.
- Test cases are prepared.
- Required browsers are installed in the execution environment.

## 8. Exit Criteria

Testing can be considered complete when:

- All planned test cases have been executed.
- Automated test results have been reviewed.
- Passed and failed tests have been identified.
- Critical failures have been investigated.
- Identified defects have been documented.
- Cross-browser execution results have been verified.
- Test execution results have been summarized.
- Relevant test reports are available.

## 9. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Application downtime | Retry testing when the application becomes available. |
| Browser compatibility issues | Execute tests across supported browsers. |
| Unstable test data | Use controlled and reusable test data. |
| Test execution failures | Review logs, screenshots, videos, and reports. |
| External API availability | Validate API failures separately from application defects. |
| Flaky automated tests | Investigate unstable tests and improve synchronization and waiting strategies. |
| CI environment issues | Review workflow logs and execution environment configuration. |

## 10. Deliverables

The expected project deliverables are:

- Test Plan.
- Test Scenarios.
- Test Cases.
- Bug Reports.
- Test Summary Report.
- Playwright Automation Test Suite.
- Page Object Model (POM).
- Test Data and Data Factories.
- GitHub Actions CI Workflow.
- HTML Test Reports.

## 11. Test Execution Summary

The current automated test suite contains 27 test cases.

The latest successful GitHub Actions execution produced the following results:

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 27 | 0 |
| Firefox | 27 | 0 |
| WebKit | 27 | 0 |
| Total Executions | 81 | 0 |

All 27 test cases passed on each of the three configured browsers in the CI environment.

## 12. Document Information

- Document Version: 1.1
- Project: QA_Training
- Document Type: Test Plan
- Testing Framework: Playwright
