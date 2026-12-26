import { api } from './api';

const VISITOR_KEY = 'dc-visitor-id';
const SESSION_VISIT_KEY = 'dc-visit-tracked';

function getOrCreateVisitorId() {
  let id = window.localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export function trackPortfolioVisit() {
  try {
    if (window.sessionStorage.getItem(SESSION_VISIT_KEY)) return;
    window.sessionStorage.setItem(SESSION_VISIT_KEY, '1');

    const visitorId = getOrCreateVisitorId();
    const deviceType = window.innerWidth < 768 ? 'mobile' : 'desktop';
    const referrer = document.referrer || '';

    api
      .trackVisit({
        visitorId,
        path: window.location.pathname || '/',
        deviceType,
        referrer,
      })
      .catch(() => {
        // Silent fail if API is offline so UX is never interrupted
      });
  } catch {
    // Ignore storage errors
  }
}

export function trackProjectEvent(projectId, projectName, eventType = 'view') {
  try {
    if (eventType === 'view') {
      const key = `dc-proj-viewed-${projectId}`;
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, '1');
    }

    const visitorId = getOrCreateVisitorId();
    api
      .trackProject({
        projectId,
        projectName,
        eventType,
        visitorId,
      })
      .catch(() => {
        // Silent fail if API is offline
      });
  } catch {
    // Ignore errors
  }
}
