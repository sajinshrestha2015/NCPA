/**
 * This script merges the coverage reports from all atom and molecule components into a single one,
 * inside the "coverage" folder
 */
 
const { exec, execSync } = require('child_process');
const fs = require('fs-extra');
const path = require('path');
const process = require('process');

const REPORTS_FOLDER = 'cov-all-reports';
const FINAL_OUTPUT_FOLDER = 'coverage';

// run nyc merge and reporter
const run = (commands) => {
    commands.forEach((command) => execSync(command, { stdio: 'inherit' }));
};

// 1. Get list of workspaces
const workspaces = execSync('yarn workspaces --json info', (err, output) => {
    // once the command has completed, the callback function is called
    if (err) {
        // log and return if we encounter an error
        console.error("could not execute command: ", err)
        return;
    }

    return output;
})

const json = JSON.parse(workspaces);
const data = JSON.parse(json.data);
const modules = [];

for (const key in data) {
    if (data.hasOwnProperty(key)) {
        modules.push(data[key].location);
        // console.log(`${key}: ${data[key].location}`);
    }
}

// Create the reports folder and move the reports from cypress and jest inside it
fs.emptyDirSync(REPORTS_FOLDER);

// For each workspace, copy <component>/tmp/coverage/coverage-final.json to root coverage folder
for (i = 0; i < modules.length; i++) {
    // console.log(i + '-' + modules[i]);
    var filePath = modules[i] + '/tmp/coverage/coverage-final.json';
    if (fs.existsSync(filePath)) {
        console.log(`/tmp/coverage/coverage-final.json EXIST`);
        fs.copyFileSync(
            `${modules[i]}/tmp/coverage/coverage-final.json`,
            `${REPORTS_FOLDER}/coverage-final.${i}.json`
        );
    }
    else {
        console.log(`/tmp/coverage/coverage-final.json not exist`);
    }
}

fs.emptyDirSync('.nyc_output');
fs.emptyDirSync(FINAL_OUTPUT_FOLDER);
  
// Run "nyc merge" inside the reports folder, merging the two coverage files into one,
// then generate the final report on the coverage folder
run([
    // "nyc merge" will create a "coverage.json" file on the root, we move it to .nyc_output
    // `npx --yes nyc merge ${REPORTS_FOLDER} && mv coverage.json .nyc_output/out.json`,
    `npx --yes nyc merge ${REPORTS_FOLDER}`,
]);

const currentPath = path.join(process.cwd(), "coverage.json");
const destinationPath = path.join(process.cwd(), ".nyc_output", "coverage.json");

fs.rename(currentPath, destinationPath, function (err) {
    if (err) {
        throw err
    } else {
        console.log("Successfully moved the file!");
    }
});

run([
    // `npx --yes nyc merge ${REPORTS_FOLDER} && mv coverage.json .nyc_output/out.json`,
    `npx --yes nyc report --reporter cobertura --report-dir ${FINAL_OUTPUT_FOLDER}`,
]);
