import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  ExternalLink,
  Eye,
  Inbox,
  LogOut,
  Mail,
  Monitor,
  RefreshCw,
  Smartphone,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import { api } from '../../lib/api';

function formatDate(iso) {
  if (!iso) return '';
  const normalized = iso.includes('T') ? iso : iso.replace(' ', 'T') + 'Z';
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

function shortDayLabel(isoDay) {
  const d = new Date(`${isoDay}T00:00:00Z`);
  return new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: '2-digit' }).format(d);
}

export default function AdminDashboard({ onLogout }) {
  const [stats, setStats] = useState(null);
  const [sessionVerified, setSessionVerified] = useState(false);
  const [messages, setMessages] = useState([]);
  const [msgFilter, setMsgFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadData = useCallback(
    async (filter = msgFilter, { silent = false } = {}) => {
      if (!silent) setLoading(true);
      if (!silent) setError('');
      try {
        const [statsData, msgsData] = await Promise.all([
          api.getAdminStats(),
          api.getAdminMessages(filter),
        ]);
        setStats(statsData);
        setSessionVerified(true);
        setMessages(msgsData.messages || []);
        setLastUpdated(new Date());
        if (silent) setError('');
      } catch (err) {
        if (err.status === 401) {
          onLogout();
          return;
        }
        if (!silent) {
          setError(err.message || 'Erreur lors du chargement des données.');
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [msgFilter, onLogout]
  );

  useEffect(() => {
    loadData(msgFilter);
  }, [msgFilter, loadData]);

  // Automatic silent refresh every 5 seconds + immediate refresh on tab focus
  useEffect(() => {
    if (!autoRefresh) return undefined;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        loadData(msgFilter, { silent: true });
      }
    }, 5000);

    const onFocusOrVisible = () => {
      if (!document.hidden) {
        loadData(msgFilter, { silent: true });
      }
    };

    document.addEventListener('visibilitychange', onFocusOrVisible);
    window.addEventListener('focus', onFocusOrVisible);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.removeEventListener('focus', onFocusOrVisible);
    };
  }, [autoRefresh, msgFilter, loadData]);

  const handleToggleRead = async (msg) => {
    setBusyId(msg.id);
    try {
      await api.toggleMessageRead(msg.id, !msg.is_read);
      await loadData(msgFilter);
    } catch (err) {
      if (err.status === 401) {
        onLogout();
        return;
      }
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (msg) => {
    const ok = window.confirm(`Supprimer le message de ${msg.name} ?`);
    if (!ok) return;
    setBusyId(msg.id);
    try {
      await api.deleteMessage(msg.id);
      await loadData(msgFilter);
    } catch (err) {
      if (err.status === 401) {
        onLogout();
        return;
      }
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleLogout = async () => {
    try {
      await api.adminLogout();
    } catch {
      // Ignore network errors on logout
    }
    onLogout();
  };

  const maxDayVisits = Math.max(
    1,
    ...(stats?.visits?.last7Days?.map((d) => d.visits) || [0])
  );
  const maxProjectViews = Math.max(
    1,
    ...(stats?.projects?.ranking?.map((p) => p.views) || [0])
  );

  if (!sessionVerified && loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0E1111] px-4 text-[#A1A9A9]">
        <div className="flex items-center gap-2.5 text-sm">
          <RefreshCw className="h-4 w-4 animate-spin text-[#B4F000]" />
          <span>Vérification de la session administrateur...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0E1111] text-[#F8FAFC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#262E2E] bg-[#0E1111]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="./images/logo.png"
              alt="Delor Christ"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover ring-1 ring-[#B4F000]/50"
            />
            <div>
              <span className="font-display block text-sm font-bold text-white sm:text-base">
                Admin · Delor Christ
              </span>
              <span className="block text-[11px] text-[#A1A9A9]">
                Messages &amp; statistiques en temps réel
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRefresh((prev) => !prev)}
              aria-pressed={autoRefresh}
              title={
                autoRefresh
                  ? 'Actualisation automatique toutes les 5 secondes (cliquer pour mettre en pause)'
                  : 'Actualisation automatique en pause (cliquer pour réactiver)'
              }
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                autoRefresh
                  ? 'border-[#B4F000]/50 bg-[#141A14] text-[#B4F000]'
                  : 'border-[#262E2E] bg-[#181D1D] text-[#A1A9A9] hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  autoRefresh ? 'bg-[#B4F000]' : 'bg-[#64748B]'
                }`}
              />
              <span>
                {autoRefresh
                  ? `Auto${
                      lastUpdated
                        ? ` · ${lastUpdated.toLocaleTimeString('fr-FR', {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}`
                        : ''
                    }`
                  : 'Auto en pause'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => loadData(msgFilter)}
              disabled={loading}
              aria-label="Actualiser maintenant"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#262E2E] bg-[#181D1D] px-3.5 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#B4F000] hover:text-[#B4F000] disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Actualiser</span>
            </button>

            <a
              href="#home"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#262E2E] bg-[#181D1D] px-3.5 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-white/40 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* 3 Real KPI Cards */}
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A9A9]">
                Visites du portfolio
              </span>
              <Users className="h-5 w-5 text-[#B4F000]" />
            </div>
            <div className="font-display mt-3 text-3xl font-extrabold text-white">
              {stats ? stats.visits.total : '...'}
            </div>
            <p className="mt-1.5 text-xs text-[#A1A9A9]">
              {stats
                ? `${stats.visits.unique} visiteur(s) unique(s) · ${stats.visits.today} aujourd'hui`
                : 'Chargement des visites...'}
            </p>
          </div>

          <div className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A9A9]">
                Projet le plus vu
              </span>
              <Trophy className="h-5 w-5 text-[#B4F000]" />
            </div>
            <div className="font-display mt-3 truncate text-2xl font-extrabold text-[#B4F000]">
              {stats
                ? stats.projects.mostViewed
                  ? stats.projects.mostViewed.projectName
                  : 'Aucune vue'
                : '...'}
            </div>
            <p className="mt-1.5 text-xs text-[#A1A9A9]">
              {stats?.projects?.mostViewed
                ? `${stats.projects.mostViewed.views} vue(s) · ${
                    stats.projects.mostViewed.githubClicks + stats.projects.mostViewed.liveClicks
                  } clic(s)`
                : 'En attente des premières visites projets'}
            </p>
          </div>

          <div className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A9A9]">
                Messages reçus
              </span>
              <Inbox className="h-5 w-5 text-[#B4F000]" />
            </div>
            <div className="font-display mt-3 text-3xl font-extrabold text-white">
              {stats ? stats.messages.total : '...'}
            </div>
            <p className="mt-1.5 text-xs text-[#A1A9A9]">
              {stats
                ? `${stats.messages.unread} non lu(s)`
                : 'Chargement de la boîte de réception...'}
            </p>
          </div>
        </section>

        {/* Analytics Row: Visits 7 days + Project Ranking */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Last 7 Days Visits */}
          <div className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white">
                Visites des 7 derniers jours
              </h2>
              {stats && (
                <div className="flex items-center gap-3 text-xs text-[#A1A9A9]">
                  <span className="inline-flex items-center gap-1">
                    <Monitor className="h-3.5 w-3.5 text-[#B4F000]" />
                    {stats.visits.devices.desktop}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Smartphone className="h-3.5 w-3.5 text-[#B4F000]" />
                    {stats.visits.devices.mobile}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex h-44 items-end justify-between gap-2.5">
              {(stats?.visits?.last7Days || []).map((item) => {
                const heightPct = Math.max(
                  item.visits > 0 ? 12 : 4,
                  Math.round((item.visits / maxDayVisits) * 100)
                );
                return (
                  <div
                    key={item.day}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="font-mono text-[11px] font-medium text-[#CBD5E1]">
                      {item.visits}
                    </span>
                    <div className="flex h-28 w-full items-end rounded-md bg-[#121616] p-1">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded transition-all duration-300 ${
                          item.visits > 0 ? 'bg-[#B4F000]' : 'bg-[#262E2E]'
                        }`}
                      />
                    </div>
                    <span className="text-[10px] capitalize text-[#A1A9A9]">
                      {shortDayLabel(item.day)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Most Viewed Projects Ranking */}
          <div className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white">
                Classement des projets les plus vus
              </h2>
              <Eye className="h-4 w-4 text-[#B4F000]" />
            </div>

            {stats && stats.projects.ranking.length === 0 ? (
              <p className="mt-6 text-sm text-[#A1A9A9]">
                Aucune vue projet enregistrée pour le moment. Parcourez la section Projets du portfolio pour voir les statistiques apparaître ici.
              </p>
            ) : (
              <ul className="mt-5 space-y-4">
                {(stats?.projects?.ranking || []).map((proj, idx) => {
                  const pct = Math.max(8, Math.round((proj.views / maxProjectViews) * 100));
                  return (
                    <li key={proj.projectId}>
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-white">
                          <span className="font-mono mr-2 text-xs text-[#B4F000]">
                            #{idx + 1}
                          </span>
                          {proj.projectName}
                        </span>
                        <span className="font-mono text-xs text-[#CBD5E1]">
                          {proj.views} vue(s) · {proj.githubClicks + proj.liveClicks} clic(s)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#121616]">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#B4F000]"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Messages Inbox */}
        <section className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Boîte de réception
              </h2>
              <p className="text-xs text-[#A1A9A9]">
                Tous les messages envoyés depuis le formulaire Contact de ton portfolio.
              </p>
            </div>

            <div className="inline-flex w-fit rounded-full border border-[#262E2E] bg-[#0E1111] p-1 text-xs font-semibold">
              {[
                { id: 'all', label: 'Tous' },
                { id: 'unread', label: 'Non lus' },
                { id: 'read', label: 'Lus' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMsgFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                    msgFilter === tab.id
                      ? 'bg-[#B4F000] text-[#0E1111]'
                      : 'text-[#A1A9A9] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loading && messages.length === 0 ? (
            <p className="mt-6 text-sm text-[#A1A9A9]">Chargement des messages...</p>
          ) : messages.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#262E2E] bg-[#121616] p-8 text-center">
              <Inbox className="mx-auto h-8 w-8 text-[#A1A9A9]" />
              <p className="mt-3 text-sm font-medium text-white">
                Aucun message dans cette vue
              </p>
              <p className="mt-1 text-xs text-[#A1A9A9]">
                Dès qu&apos;un visiteur soumettra le formulaire Contact, son message apparaîtra ici.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {messages.map((msg) => (
                <article
                  key={msg.id}
                  className={`rounded-xl border p-5 transition-colors ${
                    msg.is_read
                      ? 'border-[#262E2E] bg-[#121616]'
                      : 'border-[#B4F000]/50 bg-[#141A14]'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-base font-bold text-white">
                          {msg.name}
                        </h3>
                        {!msg.is_read && (
                          <span className="rounded bg-[#B4F000] px-2 py-0.5 text-[10px] font-bold uppercase text-[#0E1111]">
                            Nouveau
                          </span>
                        )}
                      </div>
                      <a
                        href={`mailto:${msg.email}`}
                        className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#B4F000] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{msg.email}</span>
                      </a>
                    </div>

                    <span className="font-mono text-xs text-[#A1A9A9]">
                      {formatDate(msg.created_at)}
                    </span>
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#E2E8F0]">
                    {msg.message}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#262E2E] pt-3.5">
                    <a
                      href={`mailto:${msg.email}?subject=${encodeURIComponent(
                        `Re: Votre message sur mon portfolio`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#B4F000] px-3.5 text-xs font-semibold text-[#0E1111] transition-colors hover:bg-[#C8FF1A]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Répondre par email</span>
                    </a>

                    <button
                      type="button"
                      disabled={busyId === msg.id}
                      onClick={() => handleToggleRead(msg)}
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#262E2E] bg-[#181D1D] px-3.5 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#B4F000] hover:text-[#B4F000] disabled:opacity-50"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      <span>{msg.is_read ? 'Marquer non lu' : 'Marquer lu'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={busyId === msg.id}
                      onClick={() => handleDelete(msg)}
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
