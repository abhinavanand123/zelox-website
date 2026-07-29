# Zelox website

The public-facing website for Zelox: a private enterprise product in active
development. It presents the product direction, intended outcomes, and bounded
validation signals without publishing implementation details, release commands,
or public-availability claims.

## Product posture

- Private development; enterprise preview is planned.
- Public content focuses on what Zelox is building, not private implementation.
- Any validation language is deliberately scoped and is not a customer-performance guarantee.

## Stack

- Vite 7
- React 19 + TypeScript (strict)
- React Router 7
- Hand-authored CSS variables, responsive layouts, and motion primitives

## Routes

- `/` — product overview, intended outcomes, and bounded validation signals
- `/docs` — high-level technology overview
- `/company` — enterprise direction and private-preview status

## Local development

```bash
npm install
npm run dev
npm run build
```

## Design principles

The site preserves Zelox’s premium technical visual language while avoiding
misleading public-release, installation, open-source, or production-readiness
signals. It supports reduced motion and light/dark themes.
