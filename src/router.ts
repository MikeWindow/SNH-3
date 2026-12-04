import { useEffect, useState } from 'react';

export function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#/, '') || '/');

  useEffect(() => {
    const onChange = () => setHash(window.location.hash.replace(/^#/, '') || '/');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const path = hash.split('?')[0] || '/';
  const query = new URLSearchParams(hash.includes('?') ? hash.split('?')[1] : '');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [path]);

  return { path, query };
}

export function navigate(to: string) {
  window.location.hash = to;
}
