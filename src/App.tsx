import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import Gallery from './Gallery';

export default function App() {
  return (
    <Authenticator socialProviders={['google']}>
      {({ signOut }) => <Gallery signOut={signOut} />}
    </Authenticator>
  );
}
