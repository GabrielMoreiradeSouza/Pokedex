<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Modified principles:
  - Template Principle 1 -> I. Simplicity by Default
  - Template Principle 2 -> II. Readability Through Clear Names
  - Template Principle 3 -> III. Maintainable Structure
  - Template Principle 4 -> IV. Accessible and Responsive Interfaces
  - Template Principle 5 -> V. Resilient Error Handling
  - added VI. Respectful External Integrations
- Added sections:
  - Delivery Standards
  - Workflow and Review Gates
- Removed sections:
  - None
- Templates requiring updates:
  - ✅ updated .specify/templates/plan-template.md
  - ✅ updated .specify/templates/spec-template.md
  - ✅ updated .specify/templates/tasks-template.md
  - ✅ no .specify/templates/commands/*.md files present
- Follow-up TODOs:
  - None
-->
# atividade-sdd Constitution

## Core Principles

### I. Simplicity by Default
Solutions MUST start from the smallest implementation that satisfies the feature
requirements. Teams MUST prefer simple control flow, straightforward data models,
and minimal architectural layers. New dependencies MUST be avoided unless they
remove meaningful maintenance cost that native platform capabilities or existing
project code cannot reasonably cover. Rationale: simple systems are cheaper to
review, easier to debug, and less likely to regress.

### II. Readability Through Clear Names
Code, files, components, and tests MUST use names that explain purpose without
requiring surrounding context. Abbreviations, overloaded utility modules, and
implicit behavior MUST be avoided unless they are established domain terms.
Public interfaces MUST favor clarity over cleverness. Rationale: readable code
reduces onboarding time and lowers the risk of incorrect changes.

### III. Maintainable Structure
Files and modules MUST stay small enough to be read and changed without
navigating large unrelated sections. Features MUST reuse existing UI components
before introducing new ones, and new shared components MUST have a narrow,
explicit responsibility. Changes MUST preserve manual testability: every feature
delivery MUST include a short, concrete manual verification path. Rationale:
maintainable structure keeps the codebase adaptable and makes regressions easier
to isolate.

### IV. Accessible and Responsive Interfaces
User-facing interfaces MUST remain usable across supported screen sizes and input
methods. New UI work MUST include accessible labels, keyboard-friendly behavior
where applicable, sufficient contrast, and layouts that adapt without breaking
core tasks on mobile and desktop widths. Rationale: accessibility and responsive
design are product requirements, not polish tasks.

### V. Resilient Error Handling
Failures MUST be anticipated at boundaries, especially user input, navigation,
and network interactions. The system MUST expose friendly error messages to
users, preserve a recoverable path where possible, and avoid silent failures.
Loading, empty, and error states MUST be explicitly handled for user-visible
flows. Rationale: clear failure handling improves trust and shortens diagnosis.

### VI. Respectful External Integrations
External API usage MUST be efficient and considerate. Integrations MUST define
loading states, friendly error handling, and basic caching or request reuse when
it meaningfully reduces duplicate calls. Features MUST avoid unnecessary polling,
burst traffic, and hidden retry loops. Rationale: respectful integrations protect
user experience, third-party limits, and operational stability.

## Delivery Standards

- Prefer existing platform capabilities and current project libraries before
  adding dependencies.
- Prefer reusable UI components over one-off visual implementations when the same
  behavior or presentation will appear in more than one place.
- Keep feature scope decomposed into small files and narrowly scoped modules.
- Every feature specification and implementation plan MUST identify how the
  change will be verified manually by a reviewer.
- When a feature depends on an external API, the specification MUST describe the
  loading, error, and caching behavior expected by users.

## Workflow and Review Gates

- Plans MUST pass a constitution check covering simplicity, naming clarity,
  maintainability, accessibility, responsive behavior, error handling, and
  external API impact when relevant.
- Specifications MUST define independently testable user scenarios and include
  edge cases for failure states and boundary conditions.
- Task lists MUST include manual verification work for each user story and MUST
  add accessibility, responsive, and integration-state tasks when the feature
  touches UI or external APIs.
- Reviews MUST reject changes that add avoidable dependencies, introduce overly
  large files without justification, omit user-facing failure states, or ship UI
  flows that cannot be exercised manually.

## Governance

This constitution overrides local feature preferences when the two conflict.
Amendments MUST be documented in this file, include the rationale for the change,
and update any affected templates in `.specify/templates/` within the same
change. Versioning follows semantic versioning for governance:

- MAJOR: removes or redefines a principle in a backward-incompatible way.
- MINOR: adds a principle, section, or materially stronger governance.
- PATCH: clarifies wording without changing policy intent.

Compliance review is mandatory during planning, specification, task generation,
and code review. Each feature artifact MUST show how it satisfies the applicable
principles, and any exception MUST be explicit, time-bounded, and justified in
the relevant plan or review record.

**Version**: 1.0.0 | **Ratified**: 2026-04-15 | **Last Amended**: 2026-04-15
