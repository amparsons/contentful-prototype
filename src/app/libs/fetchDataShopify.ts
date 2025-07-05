// libs/fetchShopify.ts

export async function fetchFromShopify<TResponse = unknown, TVariables = Record<string, unknown>>(
  query: string,
  variables?: TVariables
): Promise<TResponse> {
  const shop = process.env.SHOPIFY_STORE_DOMAIN;
  const accessToken = process.env.SHOPIFY_ADMIN_API_ACCESS_TOKEN;

  if (!shop) {
    throw new Error('SHOPIFY_STORE_DOMAIN is not defined');
  }
  if (!accessToken) {
    throw new Error('SHOPIFY_ADMIN_API_ACCESS_TOKEN is not defined');
  }

  const endpoint = `https://${shop}/admin/api/2024-04/graphql.json`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': accessToken,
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

  return result.data as TResponse;
}