# Setup Guide

This guide provides setup instructions for all platforms (Windows, Mac, and Linux). Platform-specific instructions are clearly marked.

## Prerequisites

Before starting, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
  - **Windows:** Choose Windows Installer (.msi) for 64-bit
  - **Mac:** Use Homebrew (`brew install node`) or download installer
  - **Linux:** Use package manager or download installer
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/downloads)
  - **Windows:** Download from [git-scm.com](https://git-scm.com/download/win) - **Important:** Select "Git Bash" option during installation
  - **Mac/Linux:** Usually pre-installed or use package manager
- **IDE** (Choose one):
  - **Visual Studio Code** (Recommended) - [Download](https://code.visualstudio.com/)
  - **IntelliJ IDEA** (WebStorm or Ultimate edition) - [Download](https://www.jetbrains.com/idea/)

## Quick Start

### Step 1: Clone the Repository

**All Platforms:**
```bash
git clone <repository-url>
cd oec-registry-test-automation
```

### Step 2: Install Dependencies

**All Platforms:**
```bash
npm install
npm run install:browsers
```

> **Note:** Playwright will automatically download browsers for your platform. This may take a few minutes.

### Step 3: Configure Environment Variables

**Windows (Command Prompt):**
```cmd
copy .env.example .env
```

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Windows (Git Bash) / Mac / Linux:**
```bash
cp .env.example .env
```

Then edit `.env` with your configuration (use any text editor).

### Step 4: Run Tests

**All Platforms:**
```bash
npm test
```

## Platform-Specific Instructions

### Windows-Specific Setup

#### Terminal Options on Windows

You have three terminal options on Windows:

1. **Git Bash** (Recommended for consistency)
   - Unix-like commands (`cp`, `ls`, `rm`, etc.)
   - Works with all documentation examples
   - Integrated with VS Code

2. **PowerShell** (Modern Windows)
   - Modern Windows terminal
   - Better error messages
   - Use `Copy-Item` instead of `cp`

3. **Command Prompt** (Legacy)
   - Basic Windows terminal
   - Use `copy` instead of `cp`

#### Command Differences on Windows

| Task | Windows CMD | Windows PowerShell | Git Bash / Mac / Linux |
|------|-------------|-------------------|------------------------|
| Copy file | `copy file1 file2` | `Copy-Item file1 file2` | `cp file1 file2` |
| List files | `dir` | `Get-ChildItem` or `ls` | `ls` |
| Remove file | `del file` | `Remove-Item file` | `rm file` |

#### Common Windows Issues & Solutions

**Issue 1: "cp is not recognized"**
- **Problem:** Using `cp` command in Command Prompt
- **Solution:** Use Git Bash, or use `copy` in Command Prompt, or `Copy-Item` in PowerShell

**Issue 2: "Permission Denied" when installing browsers**
- **Problem:** Windows may block browser installation
- **Solution:** Run Command Prompt/PowerShell as Administrator, or install manually: `npx playwright install`

**Issue 3: Line Ending Warnings**
- **Problem:** Git may warn about line endings (LF vs CRLF)
- **Solution:** Usually harmless, but you can configure Git:
  ```bash
  git config --global core.autocrlf true
  ```

**Issue 4: Path Too Long Errors**
- **Problem:** Windows has a 260-character path limit
- **Solution:** 
  - Clone repository to a shorter path (e.g., `C:\projects\`)
  - Or enable long paths in Windows 10+:
    1. Run PowerShell as Administrator
    2. Execute: `New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force`

**Issue 5: Antivirus Blocking Playwright**
- **Problem:** Some antivirus software may flag Playwright browsers
- **Solution:** 
  - Add Playwright browser folder to antivirus exclusions: `%USERPROFILE%\AppData\Local\ms-playwright`
  - Or temporarily disable antivirus during installation

### Mac/Linux-Specific Setup

Mac and Linux users can follow the standard commands in this guide. Most commands work identically on both platforms.

**Note:** If you encounter permission issues on Linux, you may need to use `sudo` for some operations, but typically not needed for npm/Node.js operations.

## IDE Setup

### VS Code Setup (Recommended)

#### Required Extensions

##### 1. Install Playwright Extension

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for **"Playwright Test for VS Code"** (by Microsoft)
4. Click **Install**
5. The extension will automatically detect your Playwright tests

##### 2. TypeScript Support

VS Code has **built-in TypeScript support** - no extension needed!  
VS Code automatically detects TypeScript files and provides:
- Syntax highlighting
- IntelliSense (autocomplete)
- Error checking
- Type checking (when `tsconfig.json` is present)

**Optional:** For enhanced TypeScript features, you can install:
- **TypeScript Importer** - Auto-imports TypeScript modules

##### 3. Install SonarLint Extension (Recommended for Pre-Commit Validation)

**SonarLint** helps validate code quality and find issues before committing.

1. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
2. Search for **"SonarLint"** (by SonarSource)
3. Click **Install**
4. SonarLint will automatically analyze your code as you type

**Benefits:**
- **Real-time code analysis** - Issues detected while coding
- **Pre-commit validation** - Catch issues before committing
- **Code quality rules** - Aligned with SonarQube/SonarCloud
- **Security vulnerabilities** - Detect security issues early
- **Code smells** - Identify maintainability issues

**Optional: Connect to SonarQube/SonarCloud**
- Go to `File → Preferences → Settings` (Ctrl+, / Cmd+,)
- Search for "SonarLint"
- Configure connection to your SonarQube/SonarCloud server (if needed)
- This enables organization-wide rules and remote analysis

#### Using VS Code for Test Execution

- **Run individual tests:** Click the "Run Test" button above each test
- **Debug tests:** Press `F5` or click "Debug Test" button
- **View all tests:** Click the Playwright icon in the sidebar
- **Run from Test Explorer:** Use the test explorer panel to run tests by category

**Benefits:**
- Visual test execution with inline results
- Built-in debugger for test debugging
- Test explorer to navigate all tests
- No need to use terminal commands for running tests

**Terminal in VS Code:**
- **Windows:** Automatically uses Git Bash (if installed) or PowerShell
- **Mac/Linux:** Uses default terminal (bash/zsh)
- You can switch terminals using the dropdown

#### Pre-Commit Code Validation with SonarLint

**Why Use SonarLint Before Committing:**
- Catch code quality issues early
- Prevent bugs from reaching the repository
- Maintain consistent code quality
- Reduce pipeline failures due to code issues
- Save time by fixing issues before CI/CD

**How to Use:**
1. **Automatic Analysis:** SonarLint analyzes code as you type
2. **View Issues:** Issues appear with red/yellow squiggles in code
3. **Quick Fixes:** Right-click issues to see suggested fixes
4. **Status Bar:** Check SonarLint status in bottom status bar
5. **Problems Panel:** View all issues in Problems panel (Ctrl+Shift+M / Cmd+Shift+M)

**Before Committing:**
- Review SonarLint issues in Problems panel
- Fix critical and blocker issues (shown in red)
- Address code smells and security vulnerabilities (shown in yellow/orange)
- Ensure code quality standards are met
- Commit only after SonarLint issues are resolved

### IntelliJ IDEA Setup (Alternative IDE)

#### Prerequisites

- **IntelliJ IDEA** (WebStorm or Ultimate edition) - [Download](https://www.jetbrains.com/idea/)
  - WebStorm: Focused on web development (recommended for this project)
  - IntelliJ IDEA Ultimate: Full-featured IDE

#### Initial Setup

1. **Open Project in IntelliJ IDEA:**
   - Open IntelliJ IDEA
   - Select `File → Open`
   - Navigate to the project folder and select it
   - IntelliJ will automatically detect it as a Node.js/TypeScript project

2. **Configure Node.js:**
   - Go to `File → Settings` (Ctrl+Alt+S / Cmd+,)
   - Navigate to `Languages & Frameworks → Node.js`
   - Set Node.js interpreter (should auto-detect if Node.js is installed)
   - Set npm package manager

3. **Configure TypeScript:**
   - Go to `File → Settings → Languages & Frameworks → TypeScript`
   - Set TypeScript version (use bundled or select local)
   - Enable "Recompile on changes"
   - **Note:** IntelliJ IDEA has excellent built-in TypeScript support - no extension needed!

4. **Install Dependencies:**
   - IntelliJ should detect `package.json` and prompt to install dependencies
   - Or run in terminal: `npm install`
   - Right-click on `package.json` → `Show npm Scripts` to see available scripts

5. **Install SonarLint Plugin (Recommended for Pre-Commit Validation):**
   - Go to `File → Settings → Plugins` (Ctrl+Alt+S / Cmd+,)
   - Click `Marketplace` tab
   - Search for **"SonarLint"** (by SonarSource)
   - Click `Install`
   - Restart IntelliJ IDEA when prompted
   
   **Benefits:**
   - **Real-time code analysis** - Issues detected while coding
   - **Pre-commit validation** - Catch issues before committing
   - **Code quality rules** - Aligned with SonarQube/SonarCloud
   - **Security vulnerabilities** - Detect security issues early
   - **Code smells** - Identify maintainability issues
   
   **Optional: Connect to SonarQube/SonarCloud:**
   - Go to `File → Settings → Tools → SonarLint → Bindings`
   - Configure connection to your SonarQube/SonarCloud server
   - This enables organization-wide rules and remote analysis

#### Running Tests in IntelliJ IDEA

##### Option 1: Using npm Scripts (Recommended)

1. **Open npm Scripts Panel:**
   - Open `View → Tool Windows → npm` (or click npm icon in bottom toolbar)
   - You'll see all scripts from `package.json`

2. **Run Tests:**
   - Double-click `test` to run all tests
   - Double-click `test:ui` to run UI tests only
   - Double-click `test:smoke` to run smoke tests
   - Right-click script → `Run` or `Debug`

3. **View Results:**
   - Test results appear in the Run tool window
   - Click on test names to see details
   - View failures and stack traces

##### Option 2: Using Test Explorer

1. **Enable Test Runner:**
   - IntelliJ IDEA has built-in support for Playwright tests
   - Tests should be automatically detected

2. **Run Individual Tests:**
   - Open any test file (`.spec.ts`)
   - Click the green "Run" icon next to test names
   - Or right-click test → `Run 'test name'`
   - Press `Ctrl+Shift+F10` (Windows/Linux) or `Ctrl+R` (Mac) to run current test

3. **Debug Tests:**
   - Click the green "Debug" icon next to test names
   - Or right-click test → `Debug 'test name'`
   - Press `Ctrl+Shift+F9` (Windows/Linux) or `Ctrl+D` (Mac) to debug current test
   - Set breakpoints by clicking in the gutter

##### Option 3: Using Terminal (Always Available)

- Use IntelliJ's integrated terminal (`Alt+F12` / `Option+F12`)
- Run any npm script: `npm test`, `npm run test:ui`, etc.
- Same as command line, with IntelliJ integration

**Terminal in IntelliJ IDEA:**
- **Windows:** Supports PowerShell (default), Git Bash, or Command Prompt
- **Mac/Linux:** Uses default terminal (bash/zsh)
- Switch terminals: Click terminal dropdown in bottom toolbar

#### Configuration Tips

1. **Run Configurations:**
   - Create custom run configurations for frequently used commands
   - Go to `Run → Edit Configurations`
   - Click `+` → `npm`
   - Set command: `test`, `test:ui`, etc.
   - Save and run from toolbar

2. **Code Completion:**
   - IntelliJ provides excellent TypeScript/Playwright autocomplete
   - Import suggestions work automatically
   - Type inference for Playwright APIs

3. **File Watchers (Optional):**
   - Set up file watchers to auto-compile TypeScript
   - Go to `Settings → Tools → File Watchers`
   - Add TypeScript watcher (if not already present)

4. **Live Templates:**
   - Use IntelliJ's live templates for common Playwright patterns
   - Type `test` and press Tab for test template
   - Customize in `Settings → Editor → Live Templates`

#### Debugging Tests

1. **Set Breakpoints:**
   - Click in the gutter next to line numbers
   - Red dot appears indicating breakpoint

2. **Start Debug Session:**
   - Right-click test → `Debug`
   - Or click Debug icon next to test
   - Or press `Shift+F9` with test selected

3. **Debug Features:**
   - Step over (F8), Step into (F7), Step out (Shift+F8)
   - View variables in Variables panel
   - Watch expressions
   - Evaluate expressions in debug console

4. **Browser Debugging:**
   - When running in headed mode (`npm run test:headed`), browser opens
   - Can interact with browser during test execution
   - Useful for debugging UI interactions

#### Benefits of IntelliJ IDEA

- **Excellent TypeScript support** - Better autocomplete and error detection
- **Built-in test runner** - No extension needed
- **Powerful debugging** - Advanced debugger features
- **Refactoring tools** - Smart refactoring across codebase
- **Code navigation** - Jump to definitions, find usages easily
- **Integrated terminal** - Multiple terminals in IDE
- **Version control** - Built-in Git integration

#### Pre-Commit Code Validation with SonarLint

**Why Use SonarLint Before Committing:**
- Catch code quality issues early
- Prevent bugs from reaching the repository
- Maintain consistent code quality
- Reduce pipeline failures due to code issues
- Save time by fixing issues before CI/CD

**How to Use in IntelliJ:**
1. **Automatic Analysis:** SonarLint analyzes code as you type
2. **View Issues:** Issues appear with red/yellow highlighting in code
3. **Quick Fixes:** Alt+Enter (Windows/Linux) or Option+Enter (Mac) on issues to see suggested fixes
4. **SonarLint Tool Window:** View all issues in SonarLint tool window
5. **Inspection Results:** Check SonarLint issues in bottom panel

**Before Committing:**
- Review SonarLint issues in SonarLint tool window (View → Tool Windows → SonarLint)
- Fix critical and blocker issues (shown in red)
- Address code smells and security vulnerabilities (shown in yellow/orange)
- Ensure code quality standards are met
- Right-click project → `SonarLint → Analyze All Files` for full project analysis
- Commit only after SonarLint issues are resolved

**Note:** Both VS Code and IntelliJ IDEA work great with this project. Choose based on your preference. Terminal commands (`npm test`, etc.) work with both IDEs. SonarLint helps maintain code quality before committing to the repository.

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `ENV`: Environment (DEV/STG)
- `BASE_URL`: Base URL for UI tests (optional - auto-selected based on ENV)
- `API_BASE_URL`: Base URL for API tests
- Database credentials (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`)
- API authentication credentials (`API_AUTH_TOKEN`)
- Yopmail configuration (`YOPMAIL_BASE_URL`, `YOPMAIL_CODE_TIMEOUT`, etc.)

See `.env.example` for all available variables and their descriptions.

## Running Tests

### All Test Commands Work the Same on All Platforms:

**Run all tests:**
```bash
npm test
```

**Run UI tests only:**
```bash
npm run test:ui
```

**Run API tests only:**
```bash
npm run test:api
```

**Run smoke tests:**
```bash
npm run test:smoke
```

**Run regression tests:**
```bash
npm run test:regression
```

**Run in headed mode (see browser):**
```bash
npm run test:headed
```

**Run in debug mode:**
```bash
npm run test:debug
```

**View test report:**
```bash
npm run report
```

## Key Features

- ✅ Multi-browser support (Chrome, Firefox, Safari)
- ✅ Page Object Model for UI tests
- ✅ API testing with helpers
- ✅ Schema validation (TODO: Yet to implement)
- ✅ Database integration (TODO: Yet to Implement)
- ✅ Yopmail email verification
- ✅ Test tagging (@api, @ui, @regression)
- ✅ Screenshots/videos on failure

## Project Structure Overview

```
├── config/              # Environment configuration
├── constants/           # Constants (API, UI)
├── data/                # Test data
├── interfaces/          # TypeScript interfaces
├── pages/               # Page Object Models
│   ├── locators/       # Page locator files (complex pages)
│   └── *.page.ts       # Standard page objects
├── tests/               # Test files
│   ├── api/            # API tests
│   └── ui/             # UI tests
└── utils/               # Utility functions
```

## Next Steps

1. Update `.env` with the application URLs and credentials
2. Customize page objects in `pages/` directory:
   - Standard pages: `pages/*.page.ts`
   - Complex pages with many locators: `pages/locators/*.page.ts`
3. Add the test data in `data/test.user.data.ts` for user related data; create new according to the need
4. Write tests following the examples in `tests/`
5. Update API endpoints in `constants/api.constants.ts`

## Troubleshooting

### Verify Installation

**All Platforms:**
1. **Check Node.js version:**
   ```bash
   node --version
   ```
   Should be v18 or higher.

2. **Check npm version:**
   ```bash
   npm --version
   ```

3. **Verify Playwright installation:**
   ```bash
   npx playwright --version
   ```

4. **Check if browsers are installed:**
   ```bash
   npx playwright install --dry-run
   ```

5. **Run with verbose output:**
   ```bash
   npm test -- --reporter=list
   ```

### Tests Failing

- Check environment variables in `.env`
- Verify application URLs are accessible
- Check network connectivity
- Review test logs for specific errors

### Getting Help

- Check test execution logs
- Review error messages in test output
- Check Playwright documentation: [playwright.dev](https://playwright.dev)
- Contact the test automation team

## Summary

✅ **Cross-Platform:** Works on Windows, Mac, and Linux  
✅ **IDE Support:** VS Code and IntelliJ IDEA both supported  
✅ **Code Quality:** SonarLint for pre-commit validation  
✅ **TypeScript:** Built-in support in both IDEs  
✅ **Terminal Commands:** Same commands work on all platforms (except file copy commands on Windows)  

The test automation framework is fully cross-platform. All users can run tests the same way after initial setup, with only minor command differences for Windows users.

For detailed documentation, see [README.md](./README.md).
