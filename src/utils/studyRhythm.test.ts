import test from 'node:test';
import assert from 'node:assert/strict';
import { PARASHA_CYCLE_DATA } from '../data.ts';
import { computeStudyRhythm, toLocalIsoDate } from './studyRhythm.ts';

import {CICLO, semana, semanasDelCiclo} from './calendario.ts'
import {parashot} from './audio.ts'
test('Lectura del próximo Shabat, límite de año y siguiente semana',()=>{
 const d=new Date(2026,11,21)
 assert.equal(semana(d).nombre,'Vayejí')
 assert.equal(semana(d).texto,'Génesis 47:28–50:26')
 assert.equal(semana(d,1).nombre,'Shemot')
 assert.equal(semana(d,-1).ficha,'vayigash')
})
test('Shavuot en la diáspora y Nasó en Israel',()=>{
 const d=new Date(2026,4,23)
 assert.equal(semana(d).chag,true)
 assert.equal(semana(d,0,true).nombre,'Nasó')
})
test('Ciclo 2025–2030 sin huecos en las lecturas ordinarias',()=>{
 for(const il of [true,false])for(let i=0;i<310;i++){
  const s=semana(new Date(2025,0,1),i,il)
  assert.ok(s.nombre&&!s.texto.includes('undefined'))
  if(s.chag)assert.equal(s.ficha,undefined)
 }
})

test('computeStudyRhythm builds 7-day Sun-Shabat week and computes consecutive weekly streak', () => {
  // Dec 21, 2026 is Monday -> week starts Sunday Dec 20, 2026
  const now = new Date(2026, 11, 21);
  const studyDates = [
    // Two weeks ago (Sun Dec 6..Sat Dec 12): 3 days
    '2026-12-06',
    '2026-12-08',
    '2026-12-10',
    // Previous week (Sun Dec 13..Sat Dec 19): 3 days
    '2026-12-14',
    '2026-12-16',
    '2026-12-18',
    // Current week (Sun Dec 20..Sat Dec 26): 2 days so far
    '2026-12-20',
    '2026-12-21',
  ];

  const summary = computeStudyRhythm({ weeklyGoalDays: 3, studyDates }, now);
  assert.equal(summary.weekDays.length, 7);
  assert.equal(summary.weekDays[0].shortLabel, 'D');
  assert.equal(summary.weekDays[6].shortLabel, 'Sh');
  assert.equal(summary.studiedThisWeek, 2);
  assert.equal(summary.studiedToday, true);
  assert.equal(summary.goalMetThisWeek, false);
  // Previous 2 consecutive weeks met the goal!
  assert.equal(summary.weeklyStreak, 2);

  // Adding one more day this week meets goal and increments streak to 3
  const metSummary = computeStudyRhythm(
    { weeklyGoalDays: 3, studyDates: [...studyDates, '2026-12-22'] },
    now
  );
  assert.equal(metSummary.studiedThisWeek, 3);
  assert.equal(metSummary.goalMetThisWeek, true);
  assert.equal(metSummary.weeklyStreak, 3);
  assert.equal(metSummary.progressPercent, 100);
});

test('toLocalIsoDate formats zero-padded YYYY-MM-DD', () => {
  assert.equal(toLocalIsoDate(new Date(2026, 0, 5)), '2026-01-05');
});

test('El panel abre las 54 parashot en la semana que les toca', () => {
  assert.equal(CICLO.length, 54);
  const now = new Date(2026, 11, 23);
  for (const israel of [false, true]) {
    const semanas = semanasDelCiclo(now, israel);
    assert.equal(Object.keys(semanas).length, 53);
    assert.equal(semanas[53], undefined);
    for (const p of CICLO.slice(0, 53)) assert.deepEqual(semana(now, semanas[p.i], israel).ids, [p.i], p.nombre);
  }
  parashot.forEach((p, k) => assert.equal(CICLO[44 + k].nombre, p.titulo));
});
