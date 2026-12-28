# Automation Warrior — LEARNINGS.md

Tracks all published blog posts by category and date. Check this file before every run to avoid duplicate slugs.

## Publication Control

Follow [`BLOG_PUBLISHING_SOP.md`](BLOG_PUBLISHING_SOP.md) for the authoritative remote/live dedupe, 48-hour cadence controller, recovery, and release-verification procedure. A local checkout or scheduler status alone is not publication proof.

## Current Editorial Cadence (2026-09-26)

The 2026-09 repositioning remains in effect: Automation Warrior now publishes consultancy-fit business insights for leaders of service businesses. The standing, pre-approved Path A recovery authorization resumes the scheduled cadence for this repository; it does **not** revive the retired affiliate-tool topic rotation below.

The legacy affiliate tables are retained as historical slug/date records only. Most of those legacy URLs were removed by `ecd1136`; do not use them as current topic or linking targets. Restore point at the base of the original pause edit: tag `restore-2026-09-09-182021` (commit `8b60890`).

## Affiliate Link Policy (2026-07-03)

- **Never paste raw affiliate URLs in posts.** Always link through the central redirect: `/go/<tool>`. Tracking codes live in one place: `app/go/[slug]/route.ts`.
- Available slugs: `/go/gohighlevel`, `/go/kartra`, `/go/ontraport`. More (n8n, make, zapier, openai, anthropic) will be added as affiliate codes are obtained — check the route file before linking.
- **Do not add inline disclosure blockquotes** (`> *Disclosure: ...*`) — the post template auto-renders a disclosure box on any post containing affiliate links.
- Review posts must set frontmatter `schema_type: "Review"`, `tool_name`, and `rating` (only if a numeric rating is stated in the post body) to get review rich snippets.
- Internal links must be relative paths (`/blog/foo`, `/book-a-call`), never `https://automationwarrior.ai/...`. Exception: a link to the bare homepage must be written `https://www.automationwarrior.ai/` (a bare `](/)` breaks the Velite build).

## Current Category Rotation Order

AI Leadership → Team Capability → Business Outcomes → AI Governance → AI Implementation → [repeat]

The historical affiliate-tool rotation is retired with the prior site positioning; its entries remain below only as a duplicate-slug record.

## Published Posts

### Current Consultancy-Fit Editorial Cadence
| Date | Category | Slug |
|------|----------|------|
| 2026-08-22 | Technical Guide | hermes-agent-skills-guide |
| 2026-09-23 | AI Leadership | fractional-caio-first-30-days |
| 2026-09-23 | Business Outcomes | measure-ai-business-results |
| 2026-09-23 | Team Capability | team-knowledge-ai-workflows |
| 2026-09-26 | AI Governance | ai-governance-service-businesses |
| 2026-09-27 | AI Implementation | ai-implementation-roadmap-service-businesses |
| 2026-09-28 | AI Leadership | ai-leadership-plan-service-businesses |
| 2026-09-30 | Team Capability | ai-team-capability-practice-loop |
| 2026-10-02 | Business Outcomes | ai-operations-scorecard-measure-what-matters |
| 2026-10-04 | AI Governance | ai-exception-escalation-service-teams |
| 2026-10-06 | AI Implementation | ai-implementation-checklist-service-workflows |
| 2026-10-08 | AI Leadership | ai-leadership-cadence-weekly-decisions-service-teams |
| 2026-10-10 | Team Capability | ai-skills-matrix-service-teams |
| 2026-10-12 | Business Outcomes | ai-pilot-scale-decision-service-businesses |
| 2026-10-14 | AI Governance | ai-risk-tiering-service-workflows |
| 2026-10-16 | AI Implementation | ai-implementation-plan-service-workflows |
| 2026-10-18 | AI Leadership | ai-leadership-decision-rights-service-businesses |
| 2026-10-20 | Team Capability | ai-peer-review-service-teams |
| 2026-10-22 | Business Outcomes | ai-client-handoffs-for-service-businesses |
| 2026-10-24 | AI Governance | ai-vendor-due-diligence-service-teams-checklist |
| 2026-10-26 | AI Implementation | ai-implementation-change-control-service-businesses |
| 2026-10-28 | AI Leadership | ai-leadership-operating-system-service-businesses |
| 2026-10-30 | Team Capability | ai-competency-framework-service-business-teams |
| 2026-11-01 | Business Outcomes | ai-workflow-baseline-service-business-results |
| 2026-11-02 | AI Governance | ai-governance-audit-trail-service-business-teams |
| 2026-11-04 | AI Implementation | ai-workflow-acceptance-criteria-service-businesses |
| 2026-11-06 | AI Leadership | ai-leadership-review-service-business-teams |
| 2026-11-08 | Team Capability | ai-team-capability-playbook-service-businesses |
| 2026-11-10 | Business Outcomes | ai-benefits-realization-service-business-leaders |
| 2026-11-12 | AI Governance | ai-governance-review-cadence-service-businesses |
| 2026-11-14 | AI Implementation | ai-implementation-playbook-service-business-teams |
| 2026-11-16 | AI Leadership | ai-leadership-decision-log-service-businesses |
| 2026-11-18 | Team Capability | ai-team-calibration-exercises-service-businesses |
| 2026-11-20 | Business Outcomes | ai-workflow-outcome-reviews-service-businesses |
| 2026-11-22 | AI Governance | ai-governance-evidence-thresholds-service-teams |
| 2026-11-24 | AI Implementation | ai-implementation-intake-process-service-teams |
| 2026-11-26 | AI Leadership | ai-leadership-accountability-map-service-teams |
| 2026-11-28 | Team Capability | ai-team-capability-role-based-workflow-labs |
| 2026-11-30 | Business Outcomes | ai-service-handoff-scorecard-business-outcomes |
| 2026-12-02 | AI Governance | ai-governance-boundary-register-service-businesses |
| 2026-12-04 | AI Implementation | ai-implementation-readiness-assessment-service-teams |
| 2026-12-06 | AI Leadership | ai-leadership-operating-rhythm-service-teams |
| 2026-12-08 | Team Capability | ai-team-capability-roadmap-service-businesses |
| 2026-12-10 | Business Outcomes | ai-capacity-planning-service-business-outcomes |
| 2026-12-12 | AI Governance | ai-governance-client-data-workflows |
| 2026-12-14 | AI Implementation | ai-implementation-scope-control-service-workflows |
| 2026-12-16 | AI Leadership | ai-leadership-decision-escalation-service-teams |
| 2026-12-18 | Team Capability | ai-team-capability-drills-service-businesses |
| 2026-12-20 | Business Outcomes | ai-service-delivery-metrics-better-decisions |
| 2026-12-22 | AI Governance | ai-governance-incident-response-service-businesses |
| 2026-12-24 | AI Implementation | ai-implementation-handoff-plan-service-teams |
| 2026-12-26 | AI Leadership | ai-leadership-review-service-business-decisions |
| 2026-12-28 | Team Capability | ai-team-capability-review-service-workflow-readiness |

### Historical Affiliate Rotation
| Date | Slug |
|------|------|
| 2026-05-09 | go-high-level-review |
| 2026-05-11 | go-high-level-vs-hubspot |
| 2026-05-16 | go-high-level-vs-activecampaign |
| 2026-05-24 | what-is-gohighlevel |
| 2026-05-24 | gohighlevel-pricing |
| 2026-05-24 | gohighlevel-free-trial |
| 2026-05-24 | gohighlevel-for-agencies |
| 2026-05-24 | gohighlevel-for-local-business |
| 2026-05-24 | gohighlevel-ai-agents |
| 2026-05-24 | gohighlevel-automation-workflows |
| 2026-05-24 | gohighlevel-saas-mode |
| 2026-05-24 | gohighlevel-vs-clickfunnels |
| 2026-05-24 | gohighlevel-vs-salesforce |
| 2026-06-11 | gohighlevel-crm-tutorial |
| 2026-07-01 | gohighlevel-email-marketing |
| 2026-07-25 | gohighlevel-missed-call-text-back |
| 2026-08-07 | gohighlevel-calendar-setup |
| 2026-08-26 | gohighlevel-lead-source-tracking |

### n8n
| Date | Slug |
|------|------|
| 2026-06-02 | what-is-n8n |
| 2026-06-13 | n8n-self-hosted-setup |
| 2026-07-03 | n8n-ai-agent-workflows |
| 2026-07-26 | n8n-error-handling-workflow-recovery |
| 2026-08-09 | n8n-webhook-security |
| 2026-08-28 | n8n-queue-mode-scaling |

### AI/AGI/Claude
| Date | Slug |
|------|------|
| 2026-06-03 | what-is-agi |
| 2026-06-15 | claude-ai-review |
| 2026-07-07 | claude-vs-chatgpt |
| 2026-07-27 | claude-code-automation-business |
| 2026-08-10 | claude-mcp-guide |
| 2026-08-30 | claude-code-hooks-guide |

### Ontraport
| Date | Slug |
|------|------|
| 2026-06-04 | ontraport-review |
| 2026-06-17 | ontraport-vs-gohighlevel |
| 2026-07-09 | ontraport-pricing |
| 2026-07-28 | ontraport-lead-scoring |
| 2026-08-12 | ontraport-campaign-automation |
| 2026-09-01 | ontraport-forms-lead-capture-guide |

### Kartra
| Date | Slug |
|------|------|
| 2026-06-05 | kartra-vs-gohighlevel |
| 2026-06-19 | kartra-vs-kajabi |
| 2026-07-05 | kartra-vs-clickfunnels |
| 2026-07-14 | kartra-pricing |
| 2026-07-29 | kartra-email-marketing |
| 2026-08-14 | kartra-landing-page-builder |
| 2026-09-03 | kartra-membership-sites-guide |

### Make.com
| Date | Slug |
|------|------|
| 2026-06-06 | make-vs-zapier |
| 2026-06-21 | make-com-tutorial-for-beginners |
| 2026-07-15 | make-com-pricing |
| 2026-07-30 | make-error-handling-reliable-automations |
| 2026-08-16 | make-data-stores-guide |
| 2026-09-05 | make-webhooks-guide |

### OpenAI
| Date | Slug |
|------|------|
| 2026-06-07 | chatgpt-for-business |
| 2026-06-23 | chatgpt-api-guide |
| 2026-07-17 | openai-pricing |
| 2026-07-31 | custom-gpts-for-business |
| 2026-08-18 | openai-responses-api-guide |

### Zapier
| Date | Slug |
|------|------|
| 2026-06-08 | zapier-review |
| 2026-06-25 | zapier-pricing-guide |
| 2026-07-20 | zapier-agents-guide |
| 2026-08-01 | zapier-tables-guide |
| 2026-08-20 | zapier-paths-guide |

### Hermes AI
| Date | Slug |
|------|------|
| 2026-06-09 | what-is-hermes-ai |
| 2026-06-27 | hermes-ai-vs-chatgpt |
| 2026-07-22 | hermes-agent-business-automation |
| 2026-08-03 | hermes-agent-cron-jobs |
| 2026-08-22 | hermes-agent-skills-guide |

### Automation Tips
| Date | Slug |
|------|------|
| 2026-06-10 | business-automation-guide |
| 2026-06-29 | automated-lead-followup-system |
| 2026-07-23 | small-business-workflow-automation |
| 2026-07-24 | ai-automation-audit |
| 2026-08-05 | human-in-the-loop-automation |
| 2026-08-24 | business-process-documentation-for-automation |

## Draft Posts (not yet published)
| Slug | Category |
|------|----------|
| how-to-connect-chatgpt-to-n8n | n8n |
| kartra-review | Kartra |
| make-com-review | Make.com |
| n8n-vs-make | n8n |
| n8n-vs-zapier | n8n |

## Last Run
- **Date:** 2026-12-28
- **Category:** Team Capability
- **Slug:** ai-team-capability-review-service-workflow-readiness
- **Next category in rotation:** Business Outcomes
