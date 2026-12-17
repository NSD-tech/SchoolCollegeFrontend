import { useState } from 'react';

export default function useFormStatus() {
  const [status, setStatus] = useState({ type: '', message: '' });
  return { status, setStatus };
}
