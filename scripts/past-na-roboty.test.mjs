// WEB-FORMULAR (8. 12. 2026): skryté pole vyplněné prohlížečem nesmí zahodit přihlášku od člověka.
// Spuštění: node --test scripts/past-na-roboty.test.mjs (Node 24 načte .ts bez překladu; src/lib/past-na-roboty.ts nemá importy).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jeRobot, pastVyplnena, rychleOdeslani } from '../src/lib/past-na-roboty.ts';

const kontakt = { parentName: 'Jana', email: 'jana@example.com', childName: '', childGrade: '2', ivStatus: 'ano', message: '', gdpr: true, _t: 1 };

test('prázdná past: nikdy robot, ani s odkazem ve zprávě', () => {
  assert.equal(jeRobot({ ...kontakt, website: '', phone: '123', message: 'http://x.cz' }), false);
  assert.equal(jeRobot({ ...kontakt, website: '   ', phone: '', message: 'www.x.cz' }), false);
  assert.equal(pastVyplnena({ website: '' }), false);
});

test('vyplněná past a český nebo slovenský telefon: člověk (všechna pojmenování pole)', () => {
  for (const t of ['777 123 456', '+420777123456', '00420 777 123 456', '420777123456', '+421 905 123 456', '0905 123 456', '495 123 456'])
    assert.equal(jeRobot({ ...kontakt, website: 'https://firma.cz', phone: t }), false, t);
  assert.equal(jeRobot({ website: 'x', telefon: '777123456', poznamka: 'www.x.cz' }), false);
  assert.equal(jeRobot({ website: 'x', 'phone-1': '777123456' }), false);
});

test('vyplněná past, cizí telefon a žádný odkaz (rodina v zahraničí): člověk', () => {
  for (const h of ['Jana Nováková', 'jana@example.com', '+4917612345678', 'Praha'])
    assert.equal(jeRobot({ ...kontakt, website: h, phone: '+49 176 12345678' }), false, h);
});

test('vyplněná past, cizí nebo žádný telefon a odkaz: robot (i ve vnořených polích)', () => {
  assert.equal(jeRobot({ ...kontakt, website: 'https://spam.example', phone: '88573618537' }), true);
  assert.equal(jeRobot({ ...kontakt, website: 'RobertLat', phone: '', message: 'Visit www.spam.example' }), true);
  assert.equal(jeRobot({ website: 'x', telefon: '', deti: [{ jmeno: '<a href="x">y</a>', vek: '8' }] }), true);
  assert.equal(jeRobot({ url_field: 'http://spam.example' }), true);
});

test('rychlé odeslání se jen pozná, nic nerozhoduje', () => {
  assert.equal(rychleOdeslani(10_000, 11_000), true);
  assert.equal(rychleOdeslani(10_000, 13_000), false);
  assert.equal(rychleOdeslani(undefined, 13_000), false);
  assert.equal(rychleOdeslani(20_000, 13_000), true); // hodiny telefonu napřed: dřív zahozeno, teď jen do logu
});
