#!/bin/bash

# Check the local runner from any working directory. The application services
# are separate prerequisites for an end-to-end run.
set -u
cd -- "$(dirname -- "$0")" || exit 1

failures=0
fail() {
    echo "FAIL  $*" >&2
    failures=1
}

required_files=(
    cypress.config.cjs
    cypress.junit.config.cjs
    cypress/e2e/comprehensive-e2e-suite.cy.cjs
    cypress/support/e2e.cjs
    cypress/support/commands.cjs
    Dockerfile.cypress
    docker-compose.cypress.yml
    run-cypress-e2e.sh
    CYPRESS_E2E_DOCUMENTATION.md
)

for file in "${required_files[@]}"; do
    if [[ ! -s "$file" ]]; then
        fail "Missing or empty project file: $file"
    fi
done

if command -v node >/dev/null 2>&1; then
    for file in "${required_files[@]}"; do
        if [[ "$file" == *.cjs && -s "$file" ]]; then
            node --check "$file" || fail "Invalid JavaScript: $file"
        fi
    done
    node -e "require.resolve('mocha-junit-reporter')" >/dev/null 2>&1 ||
        fail "mocha-junit-reporter is required by cypress.junit.config.cjs."
else
    fail "Node.js is required to check the Cypress runner."
fi

if [[ -x node_modules/.bin/cypress ]]; then
    node_modules/.bin/cypress verify || fail "The installed Cypress binary failed verification."
else
    fail "No local Cypress CLI at node_modules/.bin/cypress."
fi

if ! command -v docker >/dev/null 2>&1; then
    echo "Docker is unavailable for the optional container runner."
fi

if (( failures )); then
    exit 1
fi

echo "Local runner prerequisites passed. The application services and browser journey were not tested."
