import { a, defineData, type ClientSchema } from '@aws-amplify/backend';

const schema = a.schema({
  Photo: a
    .model({
      title: a.string().required(),
      s3Key: a.string().required(),
      description: a.string(),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.groups(['Admins']),
      allow.authenticated().to(['read']),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: 'userPool' },
});
