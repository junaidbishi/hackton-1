// API client for backend communication
class ApiClient {
  constructor(baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000') {
    this.baseURL = baseURL;
  }

  // Create a new chat session
  async createSession() {
    try {
      const response = await fetch(`${this.baseURL}/api/v1/chat/session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating session:', error);
      throw error;
    }
  }

  // Submit a query to the RAG system
  async submitQuery(query, sessionId, userContext = null) {
    try {
      const response = await fetch(`${this.baseURL}/api/v1/chat/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          session_id: sessionId,
          user_context: userContext
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error submitting query:', error);
      throw error;
    }
  }

  // Get chat session history
  async getSessionHistory(sessionId) {
    try {
      const response = await fetch(`${this.baseURL}/api/v1/chat/session/${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting session history:', error);
      throw error;
    }
  }

  // Get all book chapters
  async getChapters() {
    try {
      const response = await fetch(`${this.baseURL}/api/v1/book/chapters`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting chapters:', error);
      throw error;
    }
  }

  // Get a specific book chapter by slug
  async getChapterBySlug(slug) {
    try {
      const response = await fetch(`${this.baseURL}/api/v1/book/chapter/${slug}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting chapter:', error);
      throw error;
    }
  }

  // Search book content
  async searchBookContent(query, limit = 10) {
    try {
      const response = await fetch(`${this.baseURL}/api/v1/book/search?query=${encodeURIComponent(query)}&limit=${limit}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error searching book content:', error);
      throw error;
    }
  }
}

// Create a singleton instance
const apiClient = new ApiClient();

export default apiClient;