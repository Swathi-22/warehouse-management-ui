# AI usage disclosure

AI assistance was used to scaffold the project structure, draft implementation code, and prepare documentation. The developer must review and verify the submitted implementation.

Verification checklist to complete before submission:
- Run backend migrations and `python manage.py check`.
- Run the seed command with locally chosen disposable credentials.
- Exercise each role against the API, including expected HTTP 403 responses.
- Run the UI build and Playwright tests against the running API and UI.
- Inspect database constraints and test duplicate pallet/location scenarios.
- Verify hosted URLs, persistence, CORS and HTTPS.

Do not claim tests passed until they have actually been executed. Update this document with the actual tools used, corrections made, test commands, results and remaining limitations.
