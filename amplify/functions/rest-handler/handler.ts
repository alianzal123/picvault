import type { APIGatewayProxyHandler } from 'aws-lambda';

export const handler: APIGatewayProxyHandler = async (event) => {
  const claims = event.requestContext.authorizer?.claims;
  console.log('REST call', { path: event.path, user: claims?.email });
  return {
    statusCode: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': '*',
    },
    body: JSON.stringify({
      message: 'Hello from the protected REST API',
      email: claims?.email ?? null,
      groups: claims?.['cognito:groups'] ?? [],
      time: new Date().toISOString(),
    }),
  };
};
