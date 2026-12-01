 # TypeScrip and Playwright Automation POC

This repository contains my Playwright automation Proof of Concept (POC), which I developed while learning TypeScript and working on UI and API test automation.

The purpose of this project was to get hands-on experience with Playwright, understand how to structure automation tests, and practice different testing scenarios on real demo applications.

I have used TypeScript with Playwright and followed the Page Object Model (POM) approach to keep the test code organized and reusable.

## About Me

**Suraj Maurya**

QA Engineer

I have experience in manual testing, including functional testing, regression testing, API testing, and bug reporting.

I started this POC to improve my automation skills and gain practical experience with Playwright and TypeScript.

## Tools and Technologies

- Playwright
- TypeScript
- Node.js
- npm
- Visual Studio Code
- Git and GitHub

## Applications Covered

I worked on five different applications as part of this POC.

### 1. Toolshop

Website: https://practicesoftwaretesting.com

Toolshop was used to practice e-commerce automation scenarios.

Scenarios covered:

- User registration and login
- API registration and UI login
- Authentication using storage state
- Product search
- Brand and category filters
- Product sorting
- Product details
- Add to cart
- Checkout
- Product API validation
- Pagination

This module helped me understand how UI tests and API requests can work together.

I also learned how to reuse login sessions instead of logging in before every test.

### 2. Conduit

Website: https://demo.realworld.show

Conduit is a blogging application.

Scenarios covered:

- User registration
- Valid and invalid login
- Create article
- Edit article
- Delete article
- Add and delete comments
- Favourite and unfavourite articles
- Follow and unfollow users

While working on this module, I practiced using dynamic test data and creating reusable methods for common actions.

### 3. SauceDemo

Website: https://www.saucedemo.com

SauceDemo was used to practice e-commerce workflows and different user behaviors.

Scenarios covered:

- Standard user login
- Invalid login
- Locked-out user validation
- Product inventory
- Product sorting
- Add and remove products from the cart
- Checkout
- Complete purchase flow
- Problem user investigation
- Performance glitch user testing

I also executed selected tests in Chromium and Firefox to check browser compatibility.

One interesting part of this module was testing the performance glitch user.

Instead of adding fixed waits, I used Playwright assertions and waiting mechanisms to handle the delayed loading.

### 4. Restful Booker API

API: https://restful-booker.herokuapp.com

This module focused on API automation using Playwright.

Scenarios covered:

- Generate authentication token
- Create booking
- Retrieve booking
- Update booking using PUT
- Partially update booking using PATCH
- Delete booking
- Response schema validation
- Field type validation
- Negative API testing

I used reusable API methods and fixtures for authentication.

During negative testing, I observed two API issues:

| Scenario | Expected Status | Actual Status |
|----------|-----------------|---------------|
| Create booking with missing required field | 400 | 500 |
| Delete a non-existent booking | 404 | 405 |

These behaviors were documented as known defects in the automated tests.

### 5. The Internet

Website: https://the-internet.herokuapp.com

This module focused on handling different browser interactions.

Scenarios covered:

- JavaScript alerts
- iFrames
- Dynamic loading
- Multiple browser windows

I learned how to handle browser dialogs, interact with elements inside an iFrame, and switch between browser tabs.

For dynamic loading scenarios, I used Playwright's auto-waiting and assertions instead of fixed delays.

## Project Structure

The project uses Page Object Model (POM).

```text
playwright-automation-poc-suraj/
|
|-- src/
|   |-- api/
|   |-- fixtures/
|   |-- pages/
|   |   |-- conduit/
|   |   |-- saucedemo/
|   |   |-- theinternet/
|   |   |-- toolshop/
|   |-- utils/
|
|-- tests/
|   |-- booker-api/
|   |-- conduit/
|   |-- saucedemo/
|   |-- theinternet/
|   |-- toolshop/
|
|-- .env.example
|-- package.json
|-- playwright.config.ts
|-- tsconfig.json
|-- README.md
```

I have tried to keep locators and reusable actions inside Page Objects, while test files contain the actual test scenarios.

This makes the tests easier to read and maintain.

## How to Run the Project

### Prerequisites

Make sure Node.js, npm, and Git are installed.

### Clone the Repository

```bash
git clone https://github.com/Superuser991423/playwright-automation-poc-suraj.git
```

### Open the Project

```bash
cd playwright-automation-poc-suraj
```

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npx playwright install
```

### Environment Setup

Create a `.env` file in the project root using `.env.example` as a reference.

Add the required application URLs and test credentials.

The `.env` file should not be committed to Git.

## Running Tests

Run all Chromium tests:

```bash
npx playwright test --project=chromium
```

Run tests using one worker:

```bash
npx playwright test --project=chromium --workers=1
```

Run Toolshop tests:

```bash
npx playwright test tests/toolshop --project=chromium
```

Run Conduit tests:

```bash
npx playwright test tests/conduit --project=chromium
```

Run SauceDemo tests:

```bash
npx playwright test tests/saucedemo --project=chromium
```

Run Restful Booker API tests:

```bash
npx playwright test tests/booker-api --project=chromium
```

Run The Internet tests:

```bash
npx playwright test tests/theinternet --project=chromium
```

Check TypeScript errors:

```bash
npx tsc --noEmit
```

List available tests:

```bash
npx playwright test --project=chromium --list
```

## Test Reports

Playwright generates an HTML report after test execution.

To view the report:

```bash
npx playwright show-report
```

The framework is also configured to capture screenshots and videos for failed tests and traces on retries.

## Test Execution Results

After completing the required modules, I executed the full regression suite in Chromium.

| Details | Result |
|---------|--------|
| Modules covered | 5 |
| Tests executed | 87 |
| Tests reported as passed | 87 |
| Execution time | Around 8 minutes |
| Browser | Chromium |

Two known API issues in Restful Booker were handled using expected-failure tests.

I also performed selected cross-browser checks in Firefox during the SauceDemo module.

## Challenges and Learning

While working on this POC, I faced a few challenges:

**1. Understanding TypeScript**

Initially, I had to spend time understanding classes, methods, interfaces, async/await, and Promise types.

Working with Page Objects helped me understand these concepts better.

**2. Handling Dynamic Elements**

Some elements were not immediately visible after navigation or clicking a button.

I learned to use Playwright's built-in waiting mechanisms and assertions instead of fixed waits.

**3. Finding the Right Locators**

During automation, some locators did not match the actual application elements.

I used Playwright error logs and page snapshots to investigate and update the locators.

**4. Managing Test Data**

For scenarios such as user registration and article creation, I used unique test data to avoid conflicts between test executions.

**5. API Response Validation**

While working with Restful Booker, I learned how to validate HTTP status codes, response structures, field types, and negative scenarios.

## What I Learned

This POC helped me get practical experience with:

- Playwright test automation
- TypeScript basics
- Page Object Model
- Reusable fixtures
- API testing
- UI testing
- Test assertions
- Authentication and storage state
- Browser event handling
- Dynamic loading
- Cross-browser execution
- Debugging test failures
- Git and GitHub

I still have more to learn, but completing these modules has helped me become more comfortable with writing and executing automation tests.

## Repository

https://github.com/Superuser991423/playwright-automation-poc-suraj

---

**Suraj Maurya**

Playwright Automation POC using TypeScript
