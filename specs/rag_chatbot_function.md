# RAG Chatbot Function Specification

## Function: `answer_book_question`

### Description
This function is designed to answer user questions based on the content of a textbook. It leverages a Retrieval-Augmented Generation (RAG) approach to retrieve relevant information from a vector database (Qdrant) and then formulates an answer. The function supports optional personalization based on the user's background and can translate the final answer into Urdu.

### Parameters

The `answer_book_question` function accepts the following parameters, encapsulated within a JSON object for API interaction:

```json
{
  "name": "answer_book_question",
  "description": "Answer a user question based on the textbook content, with optional personalization and Urdu translation.",
  "parameters": {
    "type": "object",
    "properties": {
      "question": {
        "type": "string",
        "description": "The user's question"
      },
      "chapter": {
        "type": "string",
        "description": "Chapter ID or title to restrict the search to. Optional, if not provided, search across all relevant chapters."
      },
      "user_background": {
        "type": "string",
        "description": "The user's educational background or persona (e.g., 'high school student', 'researcher', 'engineer'). Used for personalizing the answer style and depth."
      },
      "translate_to_urdu": {
        "type": "boolean",
        "description": "If true, translate the answer into Urdu. Default is false."
      }
    },
    "required": [
      "question",
      "chapter",
      "user_background",
      "translate_to_urdu"
    ]
  }
}
```

### Backend Endpoint

The function will be exposed via a FastAPI backend as a `POST` request to the `/query` endpoint.

**Request Body:**

```json
{
  "question": "What are the main principles of robotics?",
  "chapter": "chapter1-introduction-to-physical-ai",
  "user_background": "high school student",
  "translate_to_urdu": false
}
```

**Response Body:**

```json
{
  "answer": "..."
}
```

### Integration Notes

*   **Qdrant:** The backend will connect to a Qdrant vector database to perform semantic search and retrieve relevant text chunks based on the user's question and specified chapter.
*   **Response Generation:** A placeholder function for a large language model (LLM) will be called to synthesize the retrieved information and generate a coherent answer, considering the `user_background` and `translate_to_urdu` parameters.
*   **Modularity:** The backend code will be structured modularly for easy extension and maintenance.
*   **No AI Mentions:** Code comments and user-facing text will avoid direct mentions of "AI" or "LLM" where possible, adhering to the project's terminology.
