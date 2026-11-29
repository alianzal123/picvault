import { useEffect, useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import { uploadData, getUrl, remove } from 'aws-amplify/storage';
import { fetchAuthSession } from 'aws-amplify/auth';
import { get } from 'aws-amplify/api';
import type { Schema } from '../amplify/data/resource';

const client = generateClient<Schema>();
type Photo = Schema['Photo']['type'];

function PhotoCard({ photo }: { photo: Photo }) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    getUrl({ path: photo.s3Key }).then((r) => setUrl(r.url.toString()));
  }, [photo.s3Key]);

  const del = async () => {
    await remove({ path: photo.s3Key });
    await client.models.Photo.delete({ id: photo.id });
  };

  return (
    <div style={{ width: 220 }}>
      {url && <img src={url} alt={photo.title} style={{ width: '100%' }} />}
      <p>{photo.title}</p>
      <button onClick={del}>Delete</button>
    </div>
  );
}

export default function Gallery({ signOut }: { signOut?: () => void }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [groups, setGroups] = useState<string[]>([]);
  const [apiResult, setApiResult] = useState('');

  useEffect(() => {
    const sub = client.models.Photo.observeQuery().subscribe({
      next: ({ items }) => setPhotos([...items]),
    });
    fetchAuthSession().then((s) => {
      const g = s.tokens?.accessToken.payload['cognito:groups'];
      setGroups((g as string[]) ?? []);
    });
    return () => sub.unsubscribe();
  }, []);

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await uploadData({
      path: ({ identityId }) => `photos/${identityId}/${file.name}`,
      data: file,
    }).result;
    await client.models.Photo.create({
      title: file.name,
      s3Key: result.path,
    } as never);
  };

  const callRest = async () => {
    const session = await fetchAuthSession();
    const token = session.tokens?.idToken?.toString();
    const res = await get({
      apiName: 'picvault-rest-api',
      path: 'hello',
      options: { headers: { Authorization: token ?? '' } },
    }).response;
    setApiResult(JSON.stringify(await res.body.json(), null, 2));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>PicVault</h1>
      <p>
        Your groups: {groups.join(', ') || '(none yet, sign out and in again)'}
      </p>
      <button onClick={signOut}>Sign out</button>
      <hr />
      <input type="file" accept="image/*" onChange={upload} />
      <button onClick={callRest}>Call REST API</button>
      <pre>{apiResult}</pre>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {photos.map((p) => (
          <PhotoCard key={p.id} photo={p} />
        ))}
      </div>
    </div>
  );
}
