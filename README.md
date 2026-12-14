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

## Local language model
The tutor automatically starts loading the 8-bit SmolLM2 135M Instruct model from Hugging Face using Transformers.js 3.8.1. The weights are approximately 136 MB, plus runtime and tokenizer files. Browser caching is enabled. The model runs in a dedicated Web Worker on CPU/WASM. Data Saver disables automatic loading; the Local model dialog provides progress, cancel, retry, and an off switch. The math engine remains available during download or on devices that cannot run the model. Open-ended questions use the model; supported calculations use the built-in solver. Model output is not independently verified. The model is not a substitute for a teacher and is not a guaranteed child-safety filter. No weights are committed to this repository; they are downloaded from Hugging Face.

## Homework photos
Use the + button beside the message field to choose a homework photo or screenshot. Pasting a picture into the message field also works where the browser supports image paste. The app lazily loads Tesseract.js 5.1.1 and recognizes English text locally using a Web Worker. Check the preview and edit the recognized text to contain one problem, then select Send problem. A thumbnail appears in the current conversation, but photos are not persisted in chat history. The reviewed text is saved with the chat locally. No image is sent to an external AI service. The first OCR use requires a network connection for the recognition software and language data. Printed text is usually easier to recognize than handwriting; stacked fractions, superscripts, diagrams and complex notation can be misread. The text-only language model cannot interpret diagrams directly. Unsupported image formats may need converting to JPEG or PNG. Images over 25 MB are rejected.

## Reply status
An animated three-dot indicator appears during response processing, model initialization and text generation. Reduced-motion preferences disable the animation.

## Privacy
Chat, settings and practice totals use localStorage; there is no account or analytics code. The local model uses third-party downloads; the model runs locally. On shared devices, use Settings to erase chat and progress. Personalization is device-local. The site itself is public when GitHub Pages is enabled.

## Validation
The JavaScript math engine passed 15 sample numerical checks, including fraction division, linear equations, proportions, exponent precedence, rounding and geometry. The updated JavaScript parses successfully, all referenced element IDs exist, and all 15 numerical checks still pass. Browser UI, OCR recognition, and local model inference still require end-to-end testing on a device.
