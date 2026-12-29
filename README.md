# Launchpad

A starter monorepo that takes an idea from design to production on **AWS**,
the **App Store** and **Google Play**, built to be vibe-coded with Claude Code.
Every deployment runs in **GitHub Actions**: you and Claude push code and
trigger workflows; nothing touches AWS from your laptop.

```
web/       React + Vite + TypeScript         -> S3 + CloudFront
mobile/    React Native (Expo)               -> EAS Build -> App Store / Google Play
backend/   Go modular monolith               -> private EC2 behind a Kong gateway (CloudFront /api/*)
devops/    Terraform + CI deploy scripts     -> any AWS account you choose
.github/   CI, Setup, Deploy, Plan, Destroy, Mobile release workflows
.claude/   Claude Code skills + permissions  -> /kickoff, /design-to-code, /deploy, ...
```

## Start a new idea

```bash
gh repo create my-idea --template MohamedKhorshid/launchpad --private --clone
cd my-idea
make setup          # connects your AWS account via a one-time GitHub workflow
make dev            # backend :8080 + web :5173
claude              # then: /kickoff <describe your idea>
```

Then the loop is:

1. `/kickoff` - Claude writes `docs/product/spec.md` and a slice-by-slice plan
2. Design - make screens in Claude Design / Figma, then `/design-to-code`
3. Build - "build slice 1"; Claude uses `/add-backend-module` for API work
4. Ship - push to `main`, then `make deploy ENV=dev`. Merging never deploys on
   its own. Claude can run `make deploy` / `make plan` itself and read the results
5. Mobile - `/release-mobile` for TestFlight and Google Play
6. Friction with the template? `/template-feedback` logs it in `docs/feedback-log.md`

`make verify` runs every check CI runs (except Terraform and Kong) in one go.

## Factory-ready

Every repo made from this template can be worked on by an automated agent
pipeline (a "software factory") that turns GitHub issues into merged PRs:

- `.factory.yml` marks the repo for the factory and sets its limits: the
  verify command, the largest allowed change, and paths agents must not touch.
- `evidence/evidence.mjs` uses the running app, so the factory can put
  screenshots and API answers in each PR ([details](docs/getting-started.md#evidence)).
- `.github/ISSUE_TEMPLATE/factory.yml` is the feature-request form.
- `CLAUDE.md` has a **Factory mode** section with the rules for unattended runs.

Without a factory, these files change nothing.

## What Claude may do

| Allowed | Asks first | Never |
|---------|------------|-------|
| tests, lint, `make plan`, deploy **dev**, read run logs | `git push`, deploy **prod**, mobile builds | Destroy/Setup workflows, secrets, `aws`/`terraform apply` locally |

Enforced in `.claude/settings.json`. For real protection, add a required reviewer
to the `prod` environment in GitHub.

## What you need

| For | Account / tool |
|-----|----------------|
| Everything | GitHub (`gh auth login`), Go 1.24+, Node 22+ |
| Deploys | An AWS account (admin credentials only once, for setup). New accounts: ask AWS Support to enable CloudFront first ([why](docs/getting-started.md#3-connect-an-aws-account-one-time)) |
| Mobile builds | Expo account (free) |
| Store publishing | Apple Developer ($99/yr), Google Play Console ($25 once) |

Details: [docs/getting-started.md](docs/getting-started.md) ·
[architecture](docs/architecture.md) · [mobile release](docs/mobile-release.md)
