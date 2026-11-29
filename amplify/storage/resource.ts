import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'picvaultPhotos',
  access: (allow) => ({
    'photos/*': [
      allow.groups(['Users']).to(['read', 'write', 'delete']),
      allow.groups(['Admins']).to(['read', 'write', 'delete']),
      allow.authenticated.to(['read', 'write', 'delete']),
    ],
  }),
});
