🤖 Playwright AI-Driven Automation Framework

An advanced AI-powered test automation framework built using Playwright, designed to make test execution smarter, more resilient, and less dependent on brittle locators.

This project demonstrates how AI techniques can enhance UI/API automation by improving element identification, reducing maintenance, and increasing test stability.

🚀 Tech Stack
Framework: Playwright
Language: JavaScript / TypeScript
Automation Type: UI + API Testing
AI Integration: Intelligent element handling / self-healing concepts
CI/CD: GitHub Actions
🌟 Key Features
🤖 AI-Driven Element Identification
Reduces dependency on static locators (XPath/CSS)
🔄 Self-Healing Test Approach
Automatically adapts to minor UI changes
⚡ Fast & Reliable Execution
Powered by Playwright’s parallel execution
🌐 Cross-Browser Testing
Supports Chromium, Firefox, and WebKit
📡 API + UI Testing Support
End-to-end validation in a single framework
📊 Rich Reporting
Built-in Playwright HTML reports
📁 Project Structure
Playwright-AI-Driven-Automation/
│── tests/                  # Test cases (UI/API)
│── pages/                  # Page Object Models (POM)
│── utils/                  # AI utilities / helper functions
│── test-data/              # Input data
│── playwright.config.js    # Playwright configuration
│── .github/workflows/      # CI/CD pipeline
│── package.json            # Dependencies
🧠 AI Concepts Used
Smart locator strategies
Dynamic element handling
Reduced flakiness through adaptive waits
(Optional) Integration-ready for ML/AI APIs

👉 This project simulates how AI can be layered into traditional automation frameworks for next-gen QA solutions.

🧪 Sample Test
const { test, expect } = require('@playwright/test');

test('AI-driven search test', async ({ page }) => {

  await page.goto('https://www.cloudberrystore.services/');

  // Example of resilient locator strategy
  const searchBox = page.getByPlaceholder('Search') || page.locator('input[name="search"]');

  await searchBox.fill('iPhone');
  await searchBox.press('Enter');

  await expect(page).toHaveURL(/search/);
});
⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/Nitisha-19/Playwright-AI-Driven-Automation.git
cd Playwright-AI-Driven-Automation
2️⃣ Install Dependencies
npm install
3️⃣ Install Playwright Browsers
npx playwright install
▶️ Run Tests

Run all tests:

npx playwright test

Run specific test:

npx playwright test tests/<test-file>.js

Run in headed mode:

npx playwright test --headed
📊 Reports

View HTML report:

npx playwright show-report
🔄 CI/CD Integration
Automated test execution using GitHub Actions
Runs on every push / pull request
Ensures continuous quality checks

Workflow file:

.github/workflows/playwright.yml
📌 Future Enhancements
🔹 Integrate real AI/ML APIs (OpenAI, etc.)
🔹 Visual testing integration
🔹 Test data generation using AI
🔹 Self-healing locator engine
🔹 Dashboard for test analytics
