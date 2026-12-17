import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <main className="container content-page not-found"><span className="eyebrow">404 ERROR</span><h1>Page not found</h1><p>The page you requested does not exist.</p><Link className="btn btn-green" to="/">Return Home</Link></main>;
}
