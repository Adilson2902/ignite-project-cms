import { useEffect } from 'react';
import { AppProps } from 'next/app';
import Header from '../components/Header';
import '../styles/globals.scss';

function MyApp({ Component, pageProps }: AppProps): JSX.Element {
  useEffect(() => {
    // Mount only after React has hydrated the server output.
    require('../revisao-editorial.js');
  }, []);

  return (
    <>
      <Header />
      <Component {...pageProps} />{' '}
    </>
  );
}

export default MyApp;
