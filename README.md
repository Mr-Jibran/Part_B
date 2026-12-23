# Cypress UI tests

Target: https://the-internet.herokuapp.com
Requirements: Node.js and npm.
From this directory:
```
npm install
npx cypress run
npx cypress open
```

task1.cy.js covers login and navigation.
task2.cy.js covers assertions, alias, and custom command.

During setup, npm blocked Cypress's postinstall script.
The binary was installed explicitly and verified with the Cypress CLI.
Selecting reliable elements required checking the login page's IDs and button.
beforeEach starts each test from the login page.
The custom login command and alias make common interactions reusable.