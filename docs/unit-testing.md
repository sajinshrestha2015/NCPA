# Unit testing
## Unit test rules
1. Organize unit test bu module.
1. Each module should have at 80% coverage.
1. Unit test should be placed in __tests__ folder within the module.
1. Unit test code file should be suffixed with xyz.test.js.
1. Group unit test using by
    ```
    describe('<Module Name> e.g. Home', () => {
      test('renders correctly', () => { // Testing code });

      test('button click', () => { // Simulate button click });
    })
    ```
<br><br>

## Technology stack
- Jest
- react-test-renderer
<br><br>

## Run unit test
Test | Command
---- | -------
Test ONE module | <pre>yarn workspace @metlife-one/home test</pre>
Test ALL module | <pre>yarn workspaces run test</pre>
Update snapshot | <pre>yarn workspace @metlife-one/home test:update</pre>
Generate coverage | <pre>yarn workspace @metlife-one/home coverage</pre>
<br><br>
