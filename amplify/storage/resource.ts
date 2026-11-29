import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'picvaultPhotos',
  access: (allow) => ({
    'photos/{entity_id}/*': [
      allow.entity('identity').to(['read', 'write', 'delete']),
      allow.authenticated.to(['read']),
      allow.groups(['Admins']).to(['read', 'delete']),
    ],
  }),
});