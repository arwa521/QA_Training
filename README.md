## QA_Training – Automation Testing Project

![Playwright](https://img.shields.io/badge/Playwright-Automation-green)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

![Node.js](https://img.shields.io/badge/Node.js-22+-green)

![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-blue)

## About the Project

A practical Automation QA project built using JavaScript and Playwright.

The project focuses on automating UI and API tests, applying professional test automation practices, and validating application behavior across multiple browsers.

## Tools & Technologies

- JavaScript
- Node.js
- Playwright
- Git & GitHub
- GitHub Actions (CI)
- Visual Studio Code

## Application Under Test

- UI Testing: SauceDemo
- API Testing: JSONPlaceholder and ReqRes

## Testing Coverage
### UI Automation Testing

- Login and authentication scenarios.
- Product listing and product interactions.
- Shopping cart functionality.
- Checkout workflow.
- Positive and negative test scenarios.

## API Testing

- GET, POST, PUT, and DELETE requests.
- HTTP status code validation.
- Response body and headers validation.
- Positive and negative API scenarios.
- Authentication testing.

## Automation Framework Design

The project follows maintainable automation practices:

- Page Object Model (POM).
- Custom Playwright Fixtures.
- Test Data Management.
- Data Factories.
- Reusable components and methods.
- Automated assertions and synchronization.

## Cross-Browser Testing & CI

GitHub Actions is configured to execute automated tests on:

- Chromium
- Firefox
- WebKit

The CI workflow runs automatically on pushes and pull requests to the "main" branch.

HTML test reports are generated and uploaded as workflow artifacts.

## Project Structure

- `pages/` – Page Object Model classes.
- `test-data/` – Test data.
- `factories/` – Test data factories.
- `fixtures.js` – Custom Playwright fixtures.
- `login.spec.js` – Login tests.
- `products.spec.js` – Product tests.
- `cart.spec.js` – Shopping cart tests.
- `checkout.spec.js` – Checkout tests.
- `api.spec.js` – API tests.
- `playwright.config.js` – Playwright configuration.
- `.github/workflows/` – GitHub Actions CI workflow.

## How to Run the Tests

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Install Chromium**

   ```bash
   npx playwright install chromium
   ```

3. **Run All Tests**

   ```bash
   npx playwright test
   ```

4. **Run Tests on Chromium**

   ```bash
   npx playwright test --project=chromium
   ```

5. **View the HTML Report**

   ```bash
   npx playwright show-report
   ```

## Project Goal

To demonstrate practical skills in Automation QA, UI and API testing, test framework design, cross-browser testing, and Continuous Integration.

## Author

Arwa

Information Engineering Graduate

Automation QA | JavaScript | Playwright