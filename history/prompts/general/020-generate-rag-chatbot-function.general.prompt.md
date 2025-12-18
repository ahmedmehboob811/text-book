---
id: 020
title: Generate RAG Chatbot Function
stage: general
date: 2025-12-18
surface: agent
model: (current model)
feature: none
branch: main
user: user
command: Generate a ready-to-use RAG chatbot function using the following constraints and output format.
labels: ["RAG", "FastAPI", "React", "Chatbot", "Schema", "Code Generation"]
links:
  spec: "specs/rag_chatbot_function.md"
  ticket: "null"
  adr: "null"
  pr: "null"
files:
  - specs/rag_chatbot_function.md
  - rag_chatbot/backend/main.py
  - rag_chatbot/frontend/BookChatbot.jsx
  - project_folder_structure.md
tests:
  - "none"
---

## Prompt

The user initially requested to "Generate a ready-to-use RAG chatbot function".
They provided constraints: valid Python/JSX/Markdown, adherence to a 4-parameter schema, no AI mentions, and suitability for Docusaurus + backend.
Output format requested: Spec-Kit Plus markdown, FastAPI backend code, React Chatbot widget JSX, and suggested project folder structure.
Through several iterative clarifications, the user provided the complete JSON schema for the `answer_book_question` function.
They also specifically requested a FastAPI backend Python skeleton:
- Accepts POST requests at /query
- Uses `answer_book_question` schema
- Retrieves relevant text from Qdrant vector DB (placeholder)
- Calls a placeholder LLM function to generate the answer
- Returns JSON with "answer" key
- Include clean comments and modular structure
- No AI mentions

## Response snapshot

Successfully generated the requested components for a RAG chatbot:
1.  **Spec-Kit Plus markdown**: `specs/rag_chatbot_function.md` detailing the `answer_book_question` function and its schema.
2.  **FastAPI backend Python skeleton**: `rag_chatbot/backend/main.py` with a `/query` endpoint, Pydantic models, and placeholders for Qdrant and response generation.
3.  **React Chatbot widget JSX**: `rag_chatbot/frontend/BookChatbot.jsx` providing a basic UI for interacting with the backend.
4.  **Suggested project folder structure**: `project_folder_structure.md` outlining the recommended organization for the project.

## Outcome

- ✅ Impact: Successfully generated all requested code and documentation artifacts for a RAG chatbot function, adhering to all specified constraints and output formats. This provides a solid foundation for further development.
- 🧪 Tests: No automated tests were added, as the request was for skeleton code and documentation.
- 📁 Files: Four new files were created: `specs/rag_chatbot_function.md`, `rag_chatbot/backend/main.py`, `rag_chatbot/frontend/BookChatbot.jsx`, and `project_folder_structure.md`.
- 🔁 Next prompts: The user can now proceed with implementing the actual Qdrant interaction and the response generation logic, integrating the frontend widget into Docusaurus, and writing tests.
- 🧠 Reflection: The process required careful iterative clarification to obtain the complete function schema, but ultimately led to a comprehensive delivery.

## Evaluation notes (flywheel)

- Failure modes observed: Initial fragmented inputs from the user required repeated clarification requests.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Improve handling of fragmented user input by offering more structured input options or interactive schema builders.
