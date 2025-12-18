# RAG Chatbot System Overview Specification

## 1. Function Purpose

The RAG (Retrieval-Augmented Generation) Chatbot System is designed to provide intelligent, context-aware answers to user questions based on a corpus of textbook content. Its primary goal is to retrieve relevant information efficiently and synthesize it into coherent, personalized, and optionally translated responses. This system serves as an interactive knowledge interface for users interacting with the documented material.

## 2. Inputs & Outputs

The core interaction revolves around the `answer_book_question` function, exposed via the backend API.

### Input (via POST /query endpoint)

The system accepts a JSON payload corresponding to the `answer_book_question` function's parameters:

```json
{
  "question": "string",
  "chapter": "string | null",
  "user_background": "string",
  "translate_to_urdu": "boolean"
}
```

*   **`question` (string, required):** The user's query about the textbook content.
*   **`chapter` (string, optional):** An identifier or title to narrow the search to a specific chapter. If omitted, the system searches across all available relevant content.
*   **`user_background` (string, required):** Describes the user's persona or educational level (e.g., "high school student", "researcher", "engineer") to tailor the depth and style of the generated answer.
*   **`translate_to_urdu` (boolean, required):** A flag indicating whether the final answer should be translated into Urdu.

### Output (from POST /query endpoint)

The system returns a JSON payload containing the generated answer:

```json
{
  "answer": "string"
}
}
```

*   **`answer` (string):** The synthesized response to the user's question, personalized according to `user_background` and potentially translated to Urdu.

## 3. Component Responsibilities

### Backend (FastAPI Application)

*   **API Endpoint Management:** Exposes the `/query` endpoint for handling incoming user questions.
*   **Request Validation:** Validates incoming request payloads against the defined schema.
*   **Data Retrieval:** Interfaces with the Qdrant vector database to perform semantic searches and retrieve text chunks most relevant to the user's `question` and `chapter` context.
*   **Information Synthesis:** Orchestrates the process of feeding retrieved text and user context to a response generation service to formulate the final answer.
*   **Personalization & Translation:** Incorporates `user_background` for adaptive response generation and manages the `translate_to_urdu` directive for language conversion.
*   **Error Handling:** Manages exceptions and returns appropriate HTTP status codes and error messages.
*   **Database Interaction Layer:** Contains logic for connecting to and querying both Qdrant and Postgres.

### Frontend (React Chat Widget, e.g., `BookChatbot.jsx`)

*   **User Interface:** Provides an interactive form for users to input their `question`, specify `chapter`, select `user_background`, and toggle `translate_to_urdu`.
*   **State Management:** Manages the UI state, including input values, loading indicators, error messages, and the displayed answer.
*   **API Interaction:** Sends user queries to the backend `/query` endpoint via asynchronous HTTP requests.
*   **Response Display:** Renders the `answer` received from the backend to the user.
*   **User Experience:** Handles user input, form submission, and displays feedback (e.g., loading states, errors).

## 4. Database Connections

The system integrates with two distinct database types to fulfill its responsibilities:

*   **Qdrant (Vector Database):**
    *   **Purpose:** Stores vectorized representations (embeddings) of the textbook content.
    *   **Usage:** Used by the backend to perform fast and efficient semantic similarity searches, retrieving text passages that are semantically related to the user's question. This forms the "Retrieval" part of RAG.
    *   **Connection:** The FastAPI backend will establish a connection to the Qdrant instance (e.g., via `qdrant_client` library).
*   **Postgres (Relational Database):**
    *   **Purpose:** Stores structured metadata about the textbook content (e.g., chapter names, section titles, author information, content IDs) and potentially the raw text content itself. It can also store user interaction logs, personalization profiles, or other application-specific data.
    *   **Usage:** The backend might query Postgres to:
        *   Validate `chapter` identifiers provided by the user.
        *   Retrieve raw text content associated with `chapter` or specific document IDs identified by Qdrant.
        *   Store/retrieve user `user_background` profiles or preferences.
        *   Log queries and responses for analytics or system improvement.
    *   **Connection:** The FastAPI backend will establish a connection to the Postgres database (e.g., via `SQLAlchemy` or `psycopg2`).

## 5. Chat Widget Integration into Docusaurus

The React chat widget (`rag_chatbot/frontend/BookChatbot.jsx`) is designed to be easily embedded into a Docusaurus website.

### Integration Steps:

1.  **Create Docusaurus Component Wrapper:**
    *   In your Docusaurus project, create a new React component file, for example, `website/src/components/BookChatbotEmbed.js`.
    *   This wrapper component will import `BookChatbot.jsx` and render it. You might need to configure Docusaurus to correctly transpile JSX from outside its `src` directory, or copy `BookChatbot.jsx` into the Docusaurus `src/components` folder directly.

    ```jsx
    // website/src/components/BookChatbotEmbed.js
    import React from 'react';
    // Adjust the path based on where BookChatbot.jsx is relative to this file
    import BookChatbot from '../../../../rag_chatbot/frontend/BookChatbot'; 

    function BookChatbotEmbed() {
      return (
        <div style={{ maxWidth: '450px', margin: 'auto', padding: '20px' }}>
          <BookChatbot />
        </div>
      );
    }

    export default BookChatbotEmbed;
    ```

2.  **Embed in a Docusaurus Page:**
    *   You can then use this `BookChatbotEmbed` component in any Docusaurus Markdown (`.md`) or MDX (`.mdx`) page, or directly in a React page (`.js`).

    *   **Example Docusaurus MDX page (`website/src/pages/chatbot.mdx`):**

    ```mdx
    ---
    title: Ask the Book
    description: Get answers from the textbook content.
    slug: /ask-the-book
    ---

    import BookChatbotEmbed from '@site/src/components/BookChatbotEmbed';

    # Ask the Book Content

    Have a question about the material? Type it below!

    <BookChatbotEmbed />
    ```

3.  **Run Docusaurus:** Build and serve your Docusaurus site (`npm run start` or `yarn start`) to see the integrated chatbot widget.

This setup allows the chat widget to function as a seamless part of your Docusaurus-powered documentation, leveraging the backend for its retrieval and generation capabilities.