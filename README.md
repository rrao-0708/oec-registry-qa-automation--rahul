# OEC Registry Test Automation Framework

A comprehensive UI and API test automation framework using Playwright and TypeScript for testing multiple web applications and services.

## Features

- ✅ **Playwright-based** testing framework
- ✅ **TypeScript** for type-safe test code
- ✅ **Multi-browser support** (Chrome, Firefox, Safari/WebKit)
- ✅ **Separate test directories** for UI and API tests
- ✅ **Environment-based configuration** (Dev/Stage)
- ✅ **Database integration** (SQL Server)
- ✅ **Environment variables** management using .env
- ✅ **Page Object Model** pattern for UI tests
- ✅ **API testing** with request/response validation - // TODO
- ✅ **Schema validation** for API responses - // TODO
- ✅ **Yopmail integration** for email verification
- ✅ **Test tagging** for regression tests
- ✅ **Screenshots, videos, and traces** on failure
- **Performance testing** - // ToDO Future target

## Project Structure

```
oec-registry-test-automation/
├── config/                 # Configuration files
│   └── environment.config.ts
├── constants/              # Constants
│   ├── api.constants.ts
│   └── ui.constants.ts
├── data/                   # Test data
│   └── test.user.data.ts
├── interfaces/             # TypeScript interfaces
│   ├── api.interfaces.ts
│   ├── database.interfaces.ts
│   └── yopmail.interfaces.ts
├── pages/                  # Page Object Models
│   ├── base.page.ts
│   └── locators/           # Page locator files
│       ├── login.page.ts
│       └── signup.page.ts
├── tests/                  # Test files
│   ├── api/                # API tests
│   │   └── programs.api.spec.ts
│   └── ui/                 # UI tests
│       ├── login.ui.spec.ts
│       └── signup.spec.ts
├── utils/                  # Utility functions
│   ├── api.helper.ts
│   ├── database.helper.ts
│   └── yopmail.helper.ts
├── .env.example            # Environment variables template
├── .gitignore
├── package.json
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json           # TypeScript configuration
└── README.md
```

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)
- **IDE** (VS Code or IntelliJ IDEA recommended)
- SQL Server database (if using database tests)
- Access to the applications/services being tested

> 📖 **For detailed platform-specific setup instructions (Windows, Mac, Linux), see [SETUP.md](./SETUP.md)**

## Installation

Quick start:

```bash
# Clone the repository
git clone <bitbucket-repository-url>
cd oec-registry-test-automation

# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers

# Configure environment variables
cp .env.example .env
# Edit .env with your configuration
```

> 📖 **For detailed installation instructions, platform-specific commands, troubleshooting, and IDE setup, see [SETUP.md](./SETUP.md)**

## Configuration

### Environment Variables

The framework supports environment-based configuration through `.env` file. Key variables include:

| Variable | Description | Default |
|----------|-------------|---------|
| `ENV` | Environment (DEV/STG) | DEV |
| `BASE_URL` | Base URL for UI tests | Auto-selected based on ENV (DEV: development.new.oecregistry.org, STG: staging.oecregistry.org) |
| `API_BASE_URL` | Base URL for API tests | https://api.example.com |
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 3306 |
| `DB_USER` | Database user | root |
| `DB_PASSWORD` | Database password | - |
| `DB_NAME` | Database name | testdb |
| `API_AUTH_TOKEN` | API authentication token | - |
| `YOPMAIL_BASE_URL` | Yopmail base URL | https://yopmail.com |
| `YOPMAIL_CODE_TIMEOUT` | Timeout for code retrieval (ms) | 30000 |
| `YOPMAIL_RETRY_INTERVAL` | Retry interval (ms) | 2000 |
| `YOPMAIL_MAX_RETRIES` | Maximum retry attempts | 15 |

### Playwright Configuration

The `playwright.config.ts` file contains browser configurations and test settings. Key features:

- Multiple browser projects (Chromium, Firefox, WebKit)
- Screenshots, videos, and traces on failure
- HTML and JSON reporters
- Configurable timeouts

## Running Tests

### All Tests
```bash
npm test
```

### UI Tests Only
```bash
npm run test:ui
```

### API Tests Only
```bash
npm run test:api
```

### Regression Tests
```bash
# UI Regression Tests
npm run test:ui-regression

# API Regression Tests
npm run test:api-regression
```

### Browser-Specific Tests
```bash
# Chrome/Chromium
npm run test:chrome

# Firefox
npm run test:firefox

# Safari/WebKit
npm run test:webkit
```

### Debug Mode
```bash
# Debug all tests
npm run test:debug

# Debug UI tests
npm run test:ui:debug

# Debug API tests
npm run test:api:debug
```

### Headed Mode (see browser)
```bash
npm run test:headed
```

### View Test Report
```bash
npm run report
```

## Test Execution Strategy

This section explains when and how to run tests for different scenarios: daily runs, weekend regression, releases, etc.

### Execution Strategies

#### 1. Daily Smoke Tests (Weekdays)
**Purpose:** Quick validation that critical features work  
**Frequency:** Every weekday at 9 AM UTC (automated)  
**Duration:** ~5-10 minutes  
**Tests:** `@smoke` or `@critical` tagged tests

**How to run:**
- **Automatic:** Scheduled pipeline runs automatically on `main` branch
- **Manual:** Go to Bitbucket Pipelines → Run pipeline → Select `smoke-tests-dev`

#### 2. Weekend Full Regression
**Purpose:** Comprehensive test coverage  
**Frequency:** Every Saturday at 2 AM UTC (automated)  
**Duration:** ~30-45 minutes  
**Tests:** All `@ui-regression` and `@api-regression` tests on DEV

**How to run:**
- **Automatic:** Scheduled pipeline runs automatically on `main` branch
- **Manual:** Go to Bitbucket Pipelines → Run pipeline → Select `regression-dev` or `regression-stg`

#### 3. Pull Request Testing
**Purpose:** Validate changes before merge  
**Frequency:** On every PR (automated)  
**Duration:** ~10-15 minutes  
**Tests:** SonarCloud analysis + UI tests (`@ui`)

**Automatic:** Runs automatically on PR creation/update

#### 4. Release Testing
**Purpose:** Full validation before production release  
**Frequency:** Before releases (manual)  
**Duration:** ~45-60 minutes  
**Tests:** SonarCloud analysis + Full regression suite on STG

**How to run:**
- **Manual:** Go to Bitbucket Pipelines → Run pipeline → Select `release-stg`
- **Includes:** SonarCloud analysis + Full regression on STG

#### 5. Feature Branch Testing
**Purpose:** Quick validation during development  
**Frequency:** On every push to feature branch (automated)  
**Duration:** ~10-15 minutes  
**Tests:** SonarCloud analysis + Smoke tests on DEV

**Automatic:** Runs automatically on push

### Available Custom Pipelines

You can manually trigger these pipelines from Bitbucket Pipelines → Run pipeline:

| Pipeline Name | Description | Duration | When to Use |
|--------------|-------------|----------|-------------|
| `smoke-tests-dev` | Quick smoke tests | ~5-10 min | Daily validation |
| `regression-dev` | Full regression on DEV | ~30-45 min | Before merging to main |
| `regression-stg` | Full regression on STG | ~30-45 min | Before release |
| `release-stg` | Release validation (SonarCloud + Regression) | ~45-60 min | Pre-release |
| `dev-tests` | All tests on DEV | ~30-45 min | Comprehensive DEV testing |
| `stg-tests` | All tests on STG | ~30-45 min | Comprehensive STG testing |
| `ui-tests-dev` | UI tests only | ~15-20 min | UI-focused testing |
| `api-tests-dev` | API tests only | ~10-15 min | API-focused testing |
| `code-analysis` | SonarCloud only | ~2-5 min | Code quality check |

### Scheduled Pipelines

The following pipelines run automatically on the `main` branch:

#### Daily Smoke Tests
- **Schedule:** Every weekday (Mon-Fri) at 9 AM UTC
- **Tests:** Smoke/critical tests only
- **Purpose:** Quick daily health check

#### Weekend Full Regression
- **Schedule:** Every Saturday at 2 AM UTC
- **Tests:** Full regression on DEV
- **Purpose:** Comprehensive weekend validation

**Note:** Schedules can be modified in `bitbucket-pipelines.yml` if needed. See [PIPELINE_SETUP.md](./PIPELINE_SETUP.md) for details.

### Recommended Test Distribution

#### Smoke Tests (Daily - ~10 tests)
- Login with valid credentials
- Basic navigation
- Critical API endpoints
- Health check endpoints

#### Regression Tests (Weekend - ~50+ tests)
- All UI flows
- All API endpoints
- Integration tests
- Edge cases

### Best Practices for Test Execution

1. **Tag tests appropriately:**
   - Use `@smoke` for quick daily tests
   - Use `@regression` for comprehensive tests
   - Use `@critical` for business-critical flows

2. **Keep smoke tests fast:**
   - Focus on critical paths only
   - Avoid complex flows
   - Target < 10 minutes execution time

3. **Schedule strategically:**
   - Run smoke tests during business hours
   - Run full regression during off-peak hours (weekends/nights)

4. **Manual triggers:**
   - Use custom pipelines for on-demand testing
   - Trigger release pipeline before deployments

5. **Monitor build minutes:**
   - Track usage weekly
   - Optimize test execution time
   - Remove redundant tests

### Modifying Schedules

To change schedule times, edit `bitbucket-pipelines.yml`:

```yaml
schedules:
  - cron: '0 9 * * 1-5'  # Change time here (UTC)
    # Format: minute hour day month weekday
    # Example: '0 9 * * 1-5' = 9 AM UTC, Mon-Fri
```

**Cron Format:**
- `0 9 * * 1-5` = 9 AM UTC, Monday to Friday
- `0 2 * * 6` = 2 AM UTC, Saturday
- `0 6 * * 1` = 6 AM UTC, Monday

## Test Tagging

Tests are tagged for easy filtering:

### Current Tags
- `@ui` - All UI tests
- `@api` - All API tests
- `@ui-regression` - UI regression tests (critical flows)
- `@api-regression` - API regression tests (critical endpoints)

### Recommended Additional Tags
Add these tags to your tests for better control:

- `@smoke` - Quick smoke tests (login, basic navigation) - **Run daily**
- `@critical` - Critical business flows - **Run daily**
- `@regression` - Full regression suite - **Run on weekends/releases**

**Example:**
```typescript
test('@ui @smoke @critical Should login successfully', async ({ page }) => {
  // Quick login test
});
```

## Writing Tests

### UI Tests

UI tests use the Page Object Model pattern:

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/locators/login.page';
import { TestUsers } from '../../data/test.user.data';

test('Should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(TestUsers.validParticipantUser.email, TestUsers.validParticipantUser.password);
  
  // Assertions
  expect(page.url()).not.toContain('/login');
});
```

### API Tests

API tests use the ApiHelper utility:

```typescript
import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/api.helper';

test('Should get programs', async ({ request }) => {
  const apiHelper = new ApiHelper(undefined, request);
  await apiHelper.initialize(request);
  
  // TODO: Add authentication token if required
  // apiHelper.setAuthToken(token);
  
  const response = await apiHelper.get('/programs');
  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
});
```
expect(result.valid).toBe(true);
```

## Utilities

### API Helper

The `ApiHelper` class provides methods for making API requests:

- `get(url, headers?, params?)` - GET request
- `post(url, data?, headers?)` - POST request
- `put(url, data?, headers?)` - PUT request
- `patch(url, data?, headers?)` - PATCH request
- `delete(url, headers?)` - DELETE request
- `setAuthToken(token, type?)` - Set authorization token
- `setHeaders(headers)` - Set default headers

### Database Helper

The `DatabaseHelper` class provides SQL Server database operations:

- `query(sql, params?, options?)` - Execute query (params as object: `{ paramName: value }`)
- `queryWithFields(sql, params?)` - Execute query with fields (params as object: `{ paramName: value }`)
- `transaction(callback)` - Execute transaction
- `close()` - Close connection pool

**Example:**
```typescript
const dbHelper = new DatabaseHelper();
const users = await dbHelper.query('SELECT * FROM Users WHERE Status = @status', { status: 'Active' });
await dbHelper.close();
```

### Yopmail Helper

The `YopmailHelper` class handles email verification:

- `getVerificationCode(options)` - Get verification code from email
- `getVerificationCodeWithPattern(email, pattern, options?)` - Get code with custom pattern
- `waitForEmail(email, subjectFilter?, timeout?)` - Wait for email
- `navigateToInbox(email)` - Navigate to Yopmail inbox

## Yopmail Integration

The framework includes comprehensive Yopmail integration for automatic verification code retrieval:

### Features

- **Automatic email retrieval** from Yopmail inbox
- **Smart code extraction** from email subject or body
- **Custom pattern matching** for verification codes
- **Retry logic** with configurable timeouts
- **Subject filtering** for email selection
- **Multiple extraction methods**

### Configuration

Configure Yopmail settings in `.env`:

```env
YOPMAIL_BASE_URL=https://yopmail.com
YOPMAIL_CODE_TIMEOUT=30000
YOPMAIL_RETRY_INTERVAL=2000
YOPMAIL_MAX_RETRIES=15
```

## Page Object Model

The framework uses the Page Object Model pattern for UI tests:

1. **BasePage** - Base class with common methods
2. **Page Objects** - Specific page classes extending BasePage

## Best Practices

1. **Use Page Objects** for UI tests
2. **Tag tests appropriately** (@ui, @api, @regression, @smoke, @critical)
3. **Use test data files** instead of hardcoding values
4. **Validate API responses** using schema validation
5. **Use environment variables** for configuration
6. **Clean up resources** in afterAll/afterEach hooks
7. **Write descriptive test names**
8. **Use meaningful assertions**
9. **Handle async operations properly**
10. **Keep tests independent** and isolated

## Code Quality Validation (Pre-Commit)

### Using SonarLint for Pre-Commit Validation

**SonarLint** is recommended to validate code quality before committing to the repository. This helps catch issues early and prevents pipeline failures.

#### VS Code Setup

1. Install **SonarLint** extension from VS Code marketplace
2. SonarLint automatically analyzes code as you type
3. View issues in Problems panel (Ctrl+Shift+M / Cmd+Shift+M)
4. Fix issues before committing

#### IntelliJ IDEA Setup

1. Install **SonarLint** plugin from JetBrains marketplace
2. SonarLint automatically analyzes code as you type
3. View issues in SonarLint tool window
4. Fix issues before committing

#### Pre-Commit Checklist

Before committing code, ensure:
- ✅ **No critical/blocker issues** (shown in red)
- ✅ **Code smells resolved** (shown in yellow/orange)
- ✅ **Security vulnerabilities addressed**
- ✅ **Code quality standards met**
- ✅ **All SonarLint issues reviewed**

**Benefits:**
- Catch code quality issues early
- Prevent bugs from reaching repository
- Reduce pipeline failures
- Maintain consistent code quality
- Save time by fixing issues before CI/CD

**Optional:** Connect SonarLint to your SonarQube/SonarCloud server to use organization-wide rules and remote analysis.

See [SETUP.md](./SETUP.md) for detailed SonarLint installation and configuration instructions.

## Troubleshooting

### Tests failing with timeout errors

- Increase timeout values in `playwright.config.ts`
- Check network connectivity
- Verify application is running
- Check environment variables

### Database connection errors

- Verify database credentials in `.env`
- Ensure SQL Server is running
- Check network connectivity
- Verify database exists

### Yopmail integration issues

- Verify email address format
- Check Yopmail service availability
- Increase timeout values if emails are delayed
- Verify email patterns match actual email format

## Performance Testing (TODO)

The framework is set up for performance testing. One can:

1. Measure API response times
2. Use Playwright's performance APIs
3. Configure performance thresholds in tests
4. Generate performance reports

Example:
```typescript
test('API performance test', async ({ request }) => {
  const startTime = Date.now();
  const response = await apiHelper.get('/users');
  const duration = Date.now() - startTime;
  
  expect(response.status).toBe(200);
  expect(duration).toBeLessThan(1000); // Response time < 1s
});
```


**Note:** Configure the environment variables in Bitbucket Repository Settings → Pipelines → Repository variables.

## Contributing

1. Follow TypeScript best practices
2. Write tests for new features
3. Update documentation
4. Follow existing code style
5. Add appropriate test tags

## Tips for scripting
- Start with existing tests: study signup.spec.ts
- Use Playwright Inspector: npm run test:debug to see locators
- Check utilities: many helpers already exist
- Follow naming: *.spec.ts for tests, *.page.ts for page objects
- Use constants: avoid hardcoding values
- Add logging: use console.log() for debugging
- Tag tests: use @ui, @api, @regression
- Read errors: Playwright provides clear error messages
