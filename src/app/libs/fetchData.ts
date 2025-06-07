// libs/fetchContentful.ts

import { makeUrlsAbsolute } from '@/app/libs/imageUrls'; // optional, if you want to normalize URLs

export async function fetchFromContentful<TResponse = unknown, TVariables = Record<string, unknown>>(
  query: string,
  variables?: TVariables
): Promise<TResponse> {
  const spaceId = process.env.CONTENTFUL_SPACE_ID;
  const token = process.env.CONTENTFUL_ACCESS_TOKEN;
  const environment = process.env.CONTENTFUL_ENVIRONMENT;
  const baseUrl = process.env.CONTENTFUL_BASE_URL; // Optional if you want to normalize URLs

  if (!spaceId) {
    throw new Error('CONTENTFUL_SPACE_ID is not defined');
  }
  if (!token) {
    throw new Error('CONTENTFUL_ACCESS_TOKEN is not defined');
  }

  const endpoint = `https://graphql.contentful.com/content/v1/spaces/${spaceId}/environments/${environment}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const result = await response.json();

  if (result.errors) {
    console.error('GraphQL Errors:', result.errors);
    throw new Error(`GraphQL Error: ${JSON.stringify(result.errors, null, 2)}`);
  }

  if (baseUrl) {
    // Optional: Normalize URLs if you have a helper function like makeUrlsAbsolute
    const normalized = makeUrlsAbsolute(result.data, baseUrl);
    return normalized as TResponse;
  }

  return result.data as TResponse;
}