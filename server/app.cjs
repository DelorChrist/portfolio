// CommonJS entrypoint for o2switch cPanel (Phusion Passenger)
import('./src/server.js').catch((err) => {
  console.error('Failed to start Portfolio server:', err);
  process.exit(1);
});
