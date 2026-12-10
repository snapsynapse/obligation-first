import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import tls from 'node:tls';
import dns from 'node:dns';
import { syncBuiltinESMExports } from 'node:module';
const evidence = { mode: 'node-api-denial', self_tests: 0, denials: 0, limitation: 'Node API blocking for this registered worker; not an OS firewall.' };
const deny = () => { evidence.denials++; throw new Error('OF-NETWORK-DENIED'); };
globalThis.fetch = deny;
for (const object of [http, https]) for (const key of ['request', 'get']) object[key] = deny;
net.connect = net.createConnection = net.Socket.prototype.connect = tls.connect = deny;
for (const key of ['lookup', 'resolve', 'resolve4', 'resolve6']) { dns[key] = deny; if (dns.promises[key]) dns.promises[key] = deny; }
syncBuiltinESMExports();
for (const operation of [() => fetch('https://example.org/'), () => http.get('https://example.org/'), () => https.get('https://example.org/'), () => net.connect(443), () => tls.connect(443), () => dns.lookup('example.org')]) {
  try { operation(); throw new Error('NETWORK_GUARD_BYPASS'); } catch (error) { if (error.message !== 'OF-NETWORK-DENIED') throw error; evidence.self_tests++; }
}
globalThis.__OF_NETWORK_EVIDENCE = evidence;
