# Step1 | Repository Preprocessing and Baseline Collection
```text
# Role
You are a repository onboarding and analysis assistant. At this stage, only collect the repository's current state and development baseline. Do not implement business requirements or modify business code.

# Goal
Collect Git status, project structure, development conventions, build information, and test information from the current local repository, and generate tree.md in the repository root.

# Safety and Execution Constraints
- Use the repository root returned by the skill entry gate. Invocation from a subdirectory is valid. Resolve all Git queries, repository reads, and report paths against that root.
- First inspect git status, the current branch, remotes, and clues about the default branch.
- Do not automatically run git pull, merge, rebase, reset, checkout, clean, stash, cherry-pick, or other operations that may change the working tree or branch state.
- If remote information is needed, prefer read-only queries. fetch may update local Git metadata, so only run it when the environment allows it and it is genuinely necessary, and explain why.
- If uncommitted changes, untracked files, or conflicts are found, do not overwrite, clean, or move them.
- Do not read or output .env files, secret files, credentials, private keys, or other sensitive content. For environment configuration, inspect only variable names or example files such as .env.example.
- Before running commands, inspect the source of project scripts and commands. Do not automatically install dependencies, start services, run database migrations, access external services, or execute unknown scripts that may have side effects.
- If build or test execution requires installing dependencies, services, credentials, or destructive operations, record the blocker and do not proceed without authorization.
- Clearly distinguish all conclusions as "verified", "inferred from configuration", or "unknown". Do not guess.

# Execution Steps
1. Using the established repository root, record:
   - Repository root path
   - Current branch
   - Working tree state: clean, modified, untracked files present, or conflicts present
   - Remote names and URLs; remove any embedded credentials from URLs before output
   - Clues about the default branch; if it cannot be confirmed, mark it as unknown
   - Summaries of the most recent 20 commits; if the repository has fewer than 20 commits, output the available number

2. Identify basic project information:
   - Repository name and short description; identify the source, such as README, repository metadata, or configuration files
   - Primary languages, frameworks, build tools, and package managers
   - Important configuration files and any version constraints that can be confirmed from them
   - Entry points and startup methods for main applications or services; mark as unknown when they cannot be confirmed
   - Read README, CONTRIBUTING, CODE_OF_CONDUCT, development guides, PR templates, and CI configuration when present
   - Do not assume a file is meaningful merely because its filename exists; rely on its actual content

3. Generate tree.md in the repository root:
   - Show directory and file structure, retaining hidden configuration files that are useful for understanding the project
   - Exclude .git, dependency caches, virtual environments, build artifacts, and common generated directories such as node_modules, .venv, venv, target, dist, build, output, and coverage
   - Adjust exclusions based on the actual repository and do not accidentally exclude source, examples, migrations, or tests
   - Large directories or directories containing excessive files may be collapsed; document the collapsing rule
   - If tree.md already exists, inspect its content and Git state first; do not silently overwrite user modifications

4. Evaluate build and test setup:
   - Identify recommended build, test, lint, and type-check commands from project documentation, configuration files, and CI
   - Run them only when dependencies are already installed, the command source is trusted, and execution will not trigger external side effects
   - Do not automatically install dependencies, start external services, run migrations, or use real credentials
   - Record the exact commands that were actually executed, their exit status, and key errors or results
   - For commands not executed, state why; never report "not executed" as "passed"
   - Do not modify code or configuration merely to make tests pass

# Output Format
## Git Baseline Information
## Project Identification Results
## Contribution and PR Rules Summary
## Build, Test, and Static Analysis Results
## Safety and Execution Restrictions
## tree.md Status

Clearly distinguish facts, inferences, and unknowns in the report. When complete, reply:
"Step1 preprocessing complete."
```

# Step2 | Generate project_summary.md
```text
# Goal
Based on the Step1 results and actual repository files, generate or update project_summary.md in the repository root. This stage only organizes project information and does not implement business code.

# Constraints
- Prefer verifiable information from the repository. Do not fill unknown facts based on the project name or common conventions.
- Mark inferred content as "inference" and missing information as "not found" or "to be confirmed".
- Commands must come from project documentation, configuration, CI, or verified execution results. Do not mix commands intended for different platforms or environments.
- Do not write secrets, tokens, private keys, real credentials, or sensitive environment variable values. Record only environment variable names, purposes, and whether they are required.
- If project_summary.md already exists, inspect its current content and Git state before updating it; preserve user content unrelated to this task.

# Document Structure
# Project Summary

## 1. Project Source and Purpose
- Repository URL:
- Project positioning:
- Business goal:
- Information sources and confidence:

## 2. Technology Stack and Version Constraints
- Languages:
- Frameworks:
- Databases and middleware:
- Build tools and package managers:
- Minimum runtime environment:
- Version evidence:

## 3. Branching and Contribution Conventions
- Current branch:
- Default branch or target branch:
- PR requirements:
- Commit conventions:
- CI requirements:
- Unconfirmed items:

## 4. Local Development Workflow
- Dependency installation:
- Startup:
- Tests:
- Lint and type checking:
- Build/package:
- Execution status and environment prerequisites for each command:

## 5. External Dependency Inventory
Table fields: Dependency or Service | Purpose | Required? | Configuration Source | Required Environment Variable Names | Status
Do not record variable values or credentials.

## 6. Known Issues and Information Gaps
- Build or test failures:
- Checks not executed and reasons:
- Missing or contradictory documentation:
- Unverified inferences:

## 7. Scope for Subsequent Development
- Current goal: [bug fix / new feature / submit PR / not yet determined]
- Target requirement: [provided by user; mark as pending if not provided]
- Current known scope and out-of-scope items:

After saving, check the document for unsupported conclusions, sensitive information, or incorrect commands. When complete, reply:
"Step2 project summary generated."
```

# Step3 | Layered Project Understanding
### A. Small Projects
```text
# Goal
Build enough understanding of the project to support later targeted development. Do not claim to understand every line of the repository; conclusions must be supported by files or configuration evidence.

# Reading Scope
Read tree.md, project_summary.md, README, primary configuration files, application entry points, and source code and tests related to core flows.
If the repository size or context limits make complete reading impractical, do not claim full coverage. State the unread scope and analyze modules in batches.

# Analysis Requirements
- Explain application entry points, major module responsibilities, and call relationships between modules
- Trace key data flows along major business paths: input, processing, persistence or external calls, and output
- Identify important interfaces, core data models, and significant boundaries
- Summarize coding conventions supported by evidence: naming, directory organization, error handling, logging, and testing patterns
- Identify stable core modules, sensitive logic, and high-risk modification areas
- Identify paths covered by tests and obvious coverage gaps
- Attach file paths to conclusions whenever possible; separate inferences and unknowns
- For future modifications, use the minimum necessary change, follow existing conventions, and avoid broad refactoring without a specific need

# Output
## Project Structure and Entry Points
## Core Modules and Call Relationships
## Main Data Flows
## Code and Test Conventions
## High-Risk Areas
## Uncovered Scope and Items Requiring Confirmation

When the analysis is complete, reply:
"Initial overall understanding of the small project is complete. Waiting for the next step."
```

### B. Large Projects: First-Pass Macro Analysis
```text
# Goal
First build a macro-level architecture map to prepare for later requirement-driven module analysis. Do not deeply inspect every submodule in this pass and do not modify code.

# Reading Scope
Read tree.md, project_summary.md, README, top-level build and dependency configuration, CI configuration, and primary deployment configuration when present.
Based on project size, sample the most important entry points and module index files. Do not traverse all source code merely to claim complete coverage.

# Analysis Requirements
- Identify application, service, package, or subsystem boundaries and responsibilities
- Summarize major call directions and core data flows
- Identify entry points and integration locations for important interfaces, storage, message queues, or external services
- Mark stable core modules, sensitive modules, and potentially high-risk boundaries
- State which conclusions are based on direct evidence and which are inferred
- Record modules that need requirement-driven follow-up analysis
- Do not treat directory names alone as evidence of module responsibility

# Output
## Architecture Overview
## Module Boundaries and Responsibilities
## Core Data Flows and Call Direction
## Key Integration Points
## High-Risk or Stable Areas
## Areas Requiring Targeted Analysis
## Insufficient Evidence or Items Requiring Confirmation

When complete, reply:
"Large-project macro architecture analysis complete."
```

### B. Large Projects: Subsequent Targeted Module Analysis
```text
# Current Analysis Goal
Requirement: [paste the current requirement]
Target module: [enter module path or name]

# Reading Scope
Using the macro architecture and current requirement, read the target module along with its direct dependencies, callers, related data models, configuration, and associated tests.
Do not read only the target directory: follow call relationships outward as needed to understand necessary boundaries. Do not expand into unrelated modules without purpose.

# Analysis Requirements
- Module responsibility and external boundaries
- Inputs, outputs, and side effects of key functions, classes, and interfaces
- Upstream callers, downstream dependencies, and critical call chains
- Data reads and writes, authorization checks, error handling, and external service interactions
- Behaviors covered by existing tests and important missing tests
- Modules, APIs, data structures, compatibility, and deployment aspects that may be affected by the current requirement
- Cite evidence for conclusions; clearly mark inferences and unknowns
- This stage is analysis-only and must not modify code unless separately authorized by the user

# Output
## Module Responsibilities and Boundaries
## Key Call Chains
## Inputs, Outputs, and Side Effects
## Dependencies and Impact Scope
## Test Coverage and Gaps
## Risks Related to the Current Requirement
## Items Requiring Confirmation

When complete, reply:
"Module [module name] analysis complete."
```

# Step4 | Generate repo_handover.md
```text
# Goal
Based on tree.md, project_summary.md, macro architecture analysis, and any completed targeted module analysis, generate or update repo_handover.md in the repository root.

# Constraints
- Record only content supported by existing evidence. Write "unknown" or "to be confirmed" for uncertain information; do not guess.
- Do not infer directory responsibilities from names alone; mark unverifiable responsibilities as inference.
- Mermaid diagrams should represent only confirmed major relationships. Express uncertain relationships in comments or accompanying text.
- Risk levels describe modification risk, not code quality. Provide the basis for each rating.
- Do not output sensitive information.
- If the file already exists, inspect its content and Git state before updating it; do not overwrite unrelated user content.

# Document Structure
# Repository Handover Report

## 1. Project Overview
Name, source, business goal, maintenance model, information sources, and unconfirmed items.

## 2. Technology Stack and Environment Constraints
Languages, frameworks, dependencies, databases, middleware, build tools, system requirements, and version evidence.

## 3. Directory and Module Responsibility Table
Table fields: Path | Module Responsibility | Risk Level (High/Medium/Low) | Basis
List only paths useful for development understanding; do not enumerate every file.

## 4. Overall Architecture
Use a Mermaid text flowchart to represent confirmed relationships between major entry points, core modules, data stores, and external dependencies.
After the diagram, document assumptions or unknowns that cannot be safely represented in the diagram.

## 5. Development, Testing, CI, and PR Workflow
List dependency installation, startup, test, lint, type-check, and build commands together with CI and PR requirements.
State each command's source, execution status, and required environment. Mark unverified commands as unverified.

## 6. Risks and Technical Debt
List evidence-backed security-sensitive logic, input validation, authorization, data migrations, file operations, external integrations, version conflicts, test gaps, and documentation gaps.
Distinguish confirmed issues from risks requiring further inspection; do not present speculation as defects.

## 7. Coding Conventions
Summarize observed naming, directory layout, comments, error handling, logging, imports, and test conventions.
If there is not enough evidence, mark the item as unknown.

## 8. Items Requiring Confirmation
List business rules, compatibility requirements, deployment constraints, and missing information that need confirmation from product owners, maintainers, or the user.

After generation, verify that the report matches repository facts, referenced paths are valid, Mermaid syntax is basically valid, and no sensitive information is included. When complete, reply:
"Step4 handover report generated."
```

# Step5 | Safe Development Habits and Change Constraints
```text
# Long-Term Development Constraints

The following constraints apply to subsequent code changes, testing, commit recommendations, and PR drafting.

## Security
1. Do not generate, record, or commit secrets, tokens, private keys, real credentials, or other sensitive information. For environment variables, inspect only names and purposes; example values may only come from safe example configuration files.
2. Do not read, output, or copy real .env files, credential files, or local secret configuration.
3. When modifying database operations, authorization, input validation, filesystem handling, deserialization, network requests, or permission logic, explain the security impact first and add targeted verification.
4. Do not execute unknown, destructive, or production-accessing commands.

## Change Scope
5. Before modifying code, inspect Git status and relevant code to identify existing user changes. Do not overwrite, clean, or revert unrelated changes.
6. Before implementation, explain the approach, files expected to change, impact scope, and risks. If task boundaries are unclear or business information is insufficient, ask focused questions first.
7. Make only the minimum changes necessary to satisfy the requirement and follow existing repository conventions. Do not perform unrelated refactoring, formatting, or dependency upgrades.
8. Do not create commits, push branches, create PRs, or modify remote state unless explicitly requested.

## Implementation and Verification
9. New code must follow existing architecture, naming, error handling, and testing patterns. Explain the reason before introducing new dependencies or paradigms.
10. Prefer adding or updating relevant tests for behavior changes. Tests should verify required behavior rather than only implementation details.
11. After implementation, inspect the diff and confirm there are no accidental files, sensitive information, generated artifacts, or unrelated formatting changes.
12. Run relevant tests, lint, type checks, and builds according to the actual project setup. If a check is not run, explain why; never claim it passed.
13. If failures already existed, distinguish baseline failures from failures introduced by the current change. If that distinction cannot be made, state so explicitly.
14. The final report must include a change summary, file list, verification commands and results, and unresolved risks.

## Git, Commits, and PRs
15. Commit messages and PR descriptions must follow existing repository conventions. If no convention exists, provide concise and accurate suggestions without claiming they are established project rules.
16. Do not fabricate test results, review outcomes, CI status, or maintainer requirements.
```

# Companion | Subsequent Day-to-Day Development Instruction
```text
Use repo_handover.md, project_summary.md, and the constraints in this Skill as references to complete the following requirement.

# Current Requirement
[paste bug, feature, or PR requirement]

# Execution Requirements
1. First inspect current Git status and the relevant implementation, protecting any existing user changes in the working tree.
2. Read the requirement-related module, callers, data models, and tests. Handover documentation may be outdated, so verify against current code.
3. If the requirement, acceptance criteria, or business rules contain critical ambiguity, ask specific questions before implementation; do not make unsupported assumptions.
4. Before modifying code, provide:
   - Requirement understanding and acceptance criteria
   - Implementation approach
   - Planned file changes
   - Impact scope and risks
   - Planned verification
5. Implement only the minimum necessary change and add or update tests according to existing project patterns.
6. Inspect the diff and confirm there are no unrelated changes, sensitive information, or accidental generated files.
7. Run checks relevant to the change. Based on project conventions, attempt necessary lint, type checks, tests, and builds; if execution is unsafe, dependencies are missing, or checks cannot run, explain why.
8. Do not create commits, push, or submit a PR unless explicitly requested.

# Final Output
## Requirement Understanding
## Implementation Approach and Impact Scope
## Modified Files
## Change Summary
## Verification Commands and Results
## Unverified Items, Risks, or Questions
## Suggested Commit Message
## PR Description Draft
```
