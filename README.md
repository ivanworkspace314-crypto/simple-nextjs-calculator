# Simple Calculator

A calculator web app built with Next.js (App Router) and React.

## Features

- Basic arithmetic operations: `+`, `-`, `*`, `÷`
- Decimal input support
- Utility buttons:
	- `AC`: clear expression and result
	- `DEL`: remove last character
	- `=`: evaluate expression
- Error handling for invalid expressions and divide-by-zero
- Custom calculator favicon

## Tech Stack

- Next.js `16.1.6`
- React `19.2.3`
- CSS Modules

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

- `npm run dev` — start development server
- `npm run build` — create production build
- `npm run start` — run production server
- `npm run lint` — run ESLint

## Project Structure

```text
app/
	component/
		CalculatorDisplay.jsx
	utils/
		evaluateExpression.js
	globals.css
	layout.js
	page.js
	page.module.css
```

## Evaluation Logic (No Third-Party Parser)

Expression evaluation is implemented in `app/utils/evaluateExpression.js` using:

1. **Normalization** (`÷` → `/`)
2. **Tokenization** (numbers/operators)
3. **Infix to Postfix conversion** (operator precedence)
4. **Postfix evaluation** (stack-based)

This avoids `eval` and keeps calculation behavior explicit and safe.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Go to Vercel and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel auto-detects Next.js settings.
5. Click **Deploy**.

After deployment, each push to the connected branch will trigger a new deployment.

## Notes

- If you see a workspace root warning during build because of multiple lockfiles, deployment can still succeed.
- You can configure root behavior in Next.js config if needed later.
