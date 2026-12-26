import { useState } from 'react';
import { ArrowLeft, Lock, LogIn } from 'lucide-react';
import { api, setAdminToken } from '../../lib/api';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('Christdelor56@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await api.adminLogin(email.trim(), password);
      setAdminToken(data.token);
      onSuccess(data.admin);
    } catch (err) {
      setError(
        err.message || 'Impossible de se connecter. Vérifiez que le serveur API tourne.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0E1111] px-4 py-12 text-[#F8FAFC]">
      <div className="w-full max-w-md rounded-2xl border border-[#262E2E] bg-[#181D1D] p-7 sm:p-8">
        <div className="flex items-center gap-3">
          <img
            src="./images/logo.png"
            alt="Delor Christ"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-1 ring-[#B4F000]/50"
          />
          <div>
            <h1 className="font-display text-xl font-bold text-white">
              Espace Admin
            </h1>
            <p className="text-xs text-[#A1A9A9]">Portfolio Delor Christ</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]"
            >
              Email administrateur
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="w-full rounded-lg border border-[#262E2E] bg-[#0E1111] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#B4F000] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#CBD5E1]"
            >
              Mot de passe
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-lg border border-[#262E2E] bg-[#0E1111] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#B4F000] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B4F000] px-6 py-3 text-sm font-semibold text-[#0E1111] transition-colors hover:bg-[#C8FF1A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <span>Connexion en cours...</span>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>Se connecter</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-[#262E2E] pt-5 text-xs text-[#A1A9A9]">
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-medium text-[#CBD5E1] transition-colors hover:text-[#B4F000]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Retour au portfolio</span>
          </a>
          <span className="inline-flex items-center gap-1 text-[#9CA3A3]">
            <Lock className="h-3.5 w-3.5 text-[#B4F000]" />
            <span>Accès privé JWT</span>
          </span>
        </div>
      </div>
    </div>
  );
}
