

https://github.com/user-attachments/assets/4756a2db-c2c5-405e-965b-81f226914002

# WDIO Web Tests

Web UI test automation with **WebdriverIO**, **Mocha** and **JavaScript**.
Practice project built against the public training site [the-internet.herokuapp.com](https://the-internet.herokuapp.com/).

## About

The site is a collection of separate pages, each demonstrating a typical UI element or behaviour that testers meet in real projects: login forms, checkboxes, dropdowns, dynamic loading, JavaScript alerts, hovers, tables and more. This makes it a good playground for learning locators, waits and assertions one technique at a time.
The tests cover user flows such as navigating from the home page to a feature page and logging in with valid and invalid credentials.

## Tech stack

- Node.js
- WebdriverIO
- Mocha (test framework)
- JavaScript
- Git / GitHub

## Practices used

- `describe` / `it` structure with atomic test cases
- Hooks (`beforeEach` / `before` / `afterEach` / `after`) for test setup and preconditions
- Element location with CSS selectors, inspecting the DOM in browser DevTools
- Stable locators (`id`, attributes) instead of position-based XPath
- Page Object Model (POM) with `BasePage` inheritance
- Parameterized helper functions & Data-Driven Testing (DDT) approach (DRY principle)
- Assertions (`expect-webdriverio`)
- Waiting for conditions instead of fixed `pause()` calls
- Keyboard actions (`browser.keys`)
- Mouse hover (`moveTo`)
- Array assertions (`toBeElementsArrayOfSize`)
- Drag and drop interactions (`dragAndDrop`)
- Dropdown selection (`selectByVisibleText` / `selectByAttribute`)


## What is covered

- **Accessibility Issues (`accessibility-issues.e2e.js`):** Auditing HTML attributes (`alt`, `aria-label`, `role`), form labels, color contrast styles, and heading tags before and after applying fixes.
- **Add/Remove Elements (`add-remove-elements.e2e.js`):** Dynamic creation and deletion of elements, verifying element array sizes (`toBeElementsArrayOfSize`).
- **Checkboxes (`checkboxes.e2e.js`):** Verifying default states (`toBeChecked`) and independent toggling of checkboxes.
- **Drag and Drop (`drag-and-drop.e2e.js`):** Simulating drag-and-drop interactions (`dragAndDrop`) and verifying column header swaps.
- **Dropdown (`dropdown.e2e.js`):** Selecting options from a standard `<select>` list (`selectByVisibleText` / `selectByAttribute`) and verifying the active selection.
- **Dynamic Content (`dynamic-content.e2e.js`):** Verifying dynamically updating text and images across page reloads (`browser.refresh()`).
- **Form Authentication (`form-authentication.e2e.js`):** Positive and negative login flows, validation error messages, and session state.
- **Hovers (`hovers.e2e.js`):** Revealing hidden captions via mouse hover (`moveTo`) and navigating to user profile pages.
- **Key Presses (`key-presses.e2e.js`):** Simulating keyboard presses (`Enter`, `Space`, `Tab`, `Escape`, arrow keys) via `browser.keys` and verifying captured input.
- **Notification Messages (`notification-messages.e2e.js`):** Interacting with flash banners and verifying their appearance and dismissal in the DOM.
- **Radio Buttons (`radio-buttons.e2e.js`):** Verifying mutual exclusion, default selection, disabled states (`toBeDisabled`), and dynamic result updates.


## Project Structure

```text
├── Page Object Model/      # Page Object classes (BasePage, HomePage, and feature pages)
│   ├── base-page.js
│   ├── home-page.js
│   └── ... (11 feature page objects)
├── test/
│   └── specs/
|       └──  ...            # 11 Mocha test suites (*.e2e.js)
├── wdio.conf.js            # WebdriverIO configuration
├── jsconfig.json           # IntelliSense config
└── package.json            # Dependencies and scripts
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version) & npm
- [Git](https://git-scm.com)
- Google Chrome
- Active internet connection

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/tryhuba-qa/wdio-web-tests-with-mocha.git
   ```
2. Navigate to the project folder:
   ```bash
   cd wdio-web-tests-with-mocha
   ```
3. Install project dependencies (WebdriverIO, Mocha, and reporters):
   ```bash
   npm install
   ```


### Run all tests

```bash
npm run wdio
```
*(or `npx wdio run ./wdio.conf.js`)*


### Run a single test file

```bash
npx wdio run ./wdio.conf.js --spec ./test/specs/[nameTest].e2e.js
```

## Demo

### Test Execution & Console Report

https://github.com/user-attachments/assets/72ac690a-431a-4374-98be-1ea8e11231fc






