const concurrently = require('concurrently');

const services = [
  {
    name: 'API',
    command: 'npm run dev:backend',
    prefixColor: 'green',
    url: 'http://localhost:3000/api/saude',
    matches: body => JSON.parse(body).status === 'ok'
  },
  {
    name: 'WEB',
    command: 'npm run dev:frontend',
    prefixColor: 'cyan',
    url: 'http://localhost:4200/',
    matches: body => body.includes('<title>AgroSys |') && body.includes('<app-root')
  }
];

async function needsStart(service) {
  try {
    const response = await fetch(service.url, {
      signal: AbortSignal.timeout(5000),
      redirect: 'error'
    });
    if (response.ok && service.matches(await response.text())) {
      console.log(`[${service.name}] AgroSys já está em execução em ${service.url}`);
      return false;
    }
  } catch (error) {
    if (error.cause?.code === 'ECONNREFUSED') return true;
  }
  throw new Error(`[${service.name}] Não foi possível confirmar o AgroSys em ${service.url}. Verifique o serviço nessa porta.`);
}

async function start() {
  const pending = [];
  for (const service of services) {
    if (await needsStart(service)) {
      const { name, command, prefixColor } = service;
      pending.push({ name, command, prefixColor });
    }
  }
  if (pending.length) {
    const { result } = concurrently(pending, { killOthersOn: ['success', 'failure'] });
    await result;
  }
}

start().catch(error => {
  if (error instanceof Error) console.error(error.message);
  process.exitCode = 1;
});
