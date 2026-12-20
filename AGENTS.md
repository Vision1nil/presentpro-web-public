# PresentPro Web

Read the [README](README.md) for the repository map, first-run setup and verification commands. Keep this file short and link important changes to the relevant guide.

## Engineering references

1. [Standards index](docs/engineering/README.md)
2. [Architecture](docs/engineering/ARCHITECTURE_IMPLEMENTATION_GUIDE.md)
3. [Security and AI safety](docs/engineering/SECURITY_AND_AI_SAFETY_STANDARD.md)
4. [Performance](docs/engineering/PERFORMANCE_AND_COMPLEXITY_STANDARD.md)
5. [Review checklist](docs/engineering/ENGINEERING_PUSHBACK_AND_REVIEW_STANDARD.md)
6. [Auth and infrastructure](docs/runbooks/production-auth-and-infra-setup.md)

Keep live coaching in the browser. Derive identity from the verified token, scope user queries by owner, validate inputs and check paid access on the server. Treat model inputs and outputs as untrusted. Use strict TypeScript and .js relative imports in the API. Run the relevant tests, lint and builds before reporting a change complete.
