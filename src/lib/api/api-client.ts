type SendRequestOptions = {
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  body?: string;
};
export const sendRequestAsync = async (
  url: string,
  options: SendRequestOptions = {},
) => {
  try {
    const { method = 'GET', headers = {}, body } = options;

    const fetchOptions = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    };

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error; // NOTE: 必要に応じて、エラーを呼び出し元に伝播させる
  }
};
