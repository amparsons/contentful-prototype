export async function fetchFromShopify<TResponse = unknown, TVariables = Record<string, unknown>>(
  query: string,
  variables?: TVariables
): Promise<TResponse> {
  const shop = process.env.SHOPIFY_STORE_DOMAIN;
  const accessToken = process.env.SHOPIFY_STOREFRONT_API_ACCESS_TOKEN;

  if (!shop) {
    throw new Error('SHOPIFY_STORE_DOMAIN is not defined');
  }
  if (!accessToken) {
    throw new Error('SHOPIFY_STOREFRONT_API_ACCESS_TOKEN is not defined');
  }

  const endpoint = `https://${shop}/api/2024-04/graphql.json`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': accessToken,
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