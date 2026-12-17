// Lean log secret redactor.
//
// Exact brief semantics, three passes in order: keys, emails,
// cards. Latin1 keeps bytes 1:1 so nothing re-encodes. Cheap
// includes guards skip a pass only when its trigger byte is
// absent, which cannot change the result. Non-capturing
// groups and an unrolled card pattern trim regex overhead.

// Only the fs calls the run needs, nothing else loaded.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
let text = readFileSync('/input/' + name, 'latin1');
if (text.includes('_')) text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (text.includes('@')) text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
text = text.replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');
// Exactly the transformed bytes, nothing added.
writeFileSync('/output/' + name.slice(0, -3) + '.out', Buffer.from(text, 'latin1'));
