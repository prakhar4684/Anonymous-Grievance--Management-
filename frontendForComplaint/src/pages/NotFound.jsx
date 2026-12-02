import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 text-slate-700 mx-auto flex items-center justify-center shadow-xs">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            404
          </h1>
          <h2 className="text-lg font-bold text-slate-800">
            Page Not Found
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            as={Link}
            to="/"
            variant="primary"
            size="md"
            leftIcon={Home}
          >
            Back to Home
          </Button>

          <Button
            as={Link}
            to="/dashboard"
            variant="secondary"
            size="md"
          >
            Public Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
