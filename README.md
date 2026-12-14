# Math Tutor

A mobile-friendly, no-login pre-algebra tutor. No API keys, backend, or build step.

## Publish
In this repository's Settings → Pages, choose Deploy from a branch, main, / (root), and Save. The expected site is https://inevitableworry.github.io/math-tutor/ after Pages deploys.

## Learn
- Type an expression, linear equation in x, or supported word problem.
- Guided mode asks the student to work out an answer and offers hints or one step at a time.
- Choose Show all steps in Settings if preferred.
- Topic lessons, randomized practice, three difficulty levels, and local accuracy totals.
- Supported topics: arithmetic, fractions, decimals, negative numbers, percentages, linear equations, proportions, order of operations, basic geometry, powers, square roots and rounding.
- For division of fractions use the ÷ symbol or spaces around the division operator (1/2 ÷ 3/4).
- For a personalized welcome, enter a first name in Settings; it is not published or sent to a server. A URL fragment of the form #name=YourName initializes a name on a new browser.

## Optional language model
Enable AI downloads the quantized SmolLM2 135M Instruct model from Hugging Face and loads Transformers.js from jsDelivr. Inference is in a browser Web Worker using WASM. The download can be substantial and inference slow. The built-in math engine does not depend on it. Unrecognized questions can be sent to the local model when enabled; generated explanations are not verified and may be wrong. Review them with a teacher or caregiver. No claim of full curriculum coverage or safety filtering.

## Privacy
Chat, settings and practice totals use localStorage; there is no account or analytics code. The optional model uses third-party downloads; the model runs locally. On shared devices, use Settings to erase chat and progress. Personalization is device-local. The site itself is public when GitHub Pages is enabled.

## Validation
The JavaScript math engine passed 15 sample numerical checks, including fraction division, linear equations, proportions, exponent precedence, rounding and geometry. Browser UI and optional model inference still require end-to-end testing on a device.
