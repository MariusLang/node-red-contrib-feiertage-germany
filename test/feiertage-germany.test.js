/* eslint-disable import/no-unresolved */
const { describe, it, mock } = require('node:test');
const assert = require('node:assert/strict');
const EventEmitter = require('node:events');
const feiertageModule = require('../feiertage-germany');

function createDefaultConfig(overrides = {}) {
  return {
    name: 'Feiertage DE',
    local: 'DE',
    neujahr: true,
    neujahrName: 'Neujahr',
    heiligeDreiKoenige: true,
    heiligeDreiKoenigeName: 'Heilige drei Könige',
    weiberfastnacht: true,
    weiberfastnachtName: 'Weiberfastnacht',
    valentinstag: true,
    valentinstagName: 'Valentinstag',
    rosenmontag: true,
    rosenmontagName: 'Rosenmontag',
    fastnachtsdienstag: true,
    fastnachtsdienstagName: 'Fastnachtdienstag',
    aschermittwoch: true,
    aschermittwochName: 'Aschermittwoch',
    gruendonnerstag: true,
    gruendonnerstagName: 'Gründonnerstag',
    karfreitag: true,
    karfreitagName: 'Karfreitag',
    easterSunday: true,
    easterSundayName: 'Ostersonntag',
    easterMonday: true,
    easterMondayName: 'Ostermontag',
    firstMay: true,
    firstMayName: '1. Mai',
    christiHimmelfahrt: true,
    christiHimmelfahrtName: 'Christi Himmelfahrt',
    pfingstsonntag: true,
    pfingstsonntagName: 'Pfingstsonntag',
    pfingstmontag: true,
    pfingstmontagName: 'Pfingstmontag',
    fronleichnam: true,
    fronleichnamName: 'Fronleichnam',
    mariaHimmelfahrt: true,
    mariaHimmelfahrtName: 'Maria Himmelfahrt',
    tagDerDeutschenEinheit: true,
    tagDerDeutschenEinheitName: 'Tag der Deutschen Einheit',
    halloween: true,
    halloweenName: 'Halloween',
    allerheiligen: true,
    allerheiligenName: 'Allerheiligen',
    stMartin: true,
    stMartinName: 'St. Martin',
    bussUndBettag: true,
    bussUndBettagName: 'Buß und Bettag',
    nikolaus: true,
    nikolausName: 'Nikolaus',
    advent1: true,
    advent1Name: '1. Advent',
    advent2: true,
    advent2Name: '2. Advent',
    advent3: true,
    advent3Name: '3. Advent',
    advent4: true,
    advent4Name: '4. Advent',
    heiligabend: true,
    heiligabendName: 'Heiligabend',
    weihnachten1: true,
    weihnachten1Name: '1. Weihnachtsfeiertag',
    weihnachten2: true,
    weihnachten2Name: '2. Weihnachtsfeiertag',
    silvester: true,
    silvesterName: 'Silvester',
    ownHoliday1: false,
    ownHoliday1Day: 1,
    ownHoliday1Month: 1,
    ownHoliday1Name: 'own Date 1',
    ownHoliday2: false,
    ownHoliday2Day: 2,
    ownHoliday2Month: 2,
    ownHoliday2Name: 'own Date 2',
    ownHoliday3: false,
    ownHoliday3Day: 3,
    ownHoliday3Month: 3,
    ownHoliday3Name: 'own Date 3',
    ownHoliday4: false,
    ownHoliday4Day: 4,
    ownHoliday4Month: 4,
    ownHoliday4Name: 'own Date 4',
    ownHoliday5: false,
    ownHoliday5Day: 5,
    ownHoliday5Month: 5,
    ownHoliday5Name: 'own Date 5',
    ownHoliday6: false,
    ownHoliday6Day: 6,
    ownHoliday6Month: 6,
    ownHoliday6Name: 'own Date 6',
    ownHoliday7: false,
    ownHoliday7Day: 7,
    ownHoliday7Month: 7,
    ownHoliday7Name: 'own Date 7',
    ownHoliday8: false,
    ownHoliday8Day: 8,
    ownHoliday8Month: 8,
    ownHoliday8Name: 'own Date 8',
    ownHoliday9: false,
    ownHoliday9Day: 9,
    ownHoliday9Month: 9,
    ownHoliday9Name: 'own Date 9',
    ownHoliday10: false,
    ownHoliday10Day: 10,
    ownHoliday10Month: 10,
    ownHoliday10Name: 'own Date 10',
    array: false,
    dailyOutput: true,
    ...overrides,
  };
}

function createAllDisabledConfig(overrides = {}) {
  return createDefaultConfig({
    neujahr: false,
    heiligeDreiKoenige: false,
    weiberfastnacht: false,
    valentinstag: false,
    rosenmontag: false,
    fastnachtsdienstag: false,
    aschermittwoch: false,
    gruendonnerstag: false,
    karfreitag: false,
    easterSunday: false,
    easterMonday: false,
    firstMay: false,
    christiHimmelfahrt: false,
    pfingstsonntag: false,
    pfingstmontag: false,
    fronleichnam: false,
    mariaHimmelfahrt: false,
    tagDerDeutschenEinheit: false,
    halloween: false,
    allerheiligen: false,
    stMartin: false,
    bussUndBettag: false,
    nikolaus: false,
    advent1: false,
    advent2: false,
    advent3: false,
    advent4: false,
    heiligabend: false,
    weihnachten1: false,
    weihnachten2: false,
    silvester: false,
    ...overrides,
  });
}

function createNodeHarness(configOverrides = {}) {
  let NodeConstructor;
  const sent = [];
  const RED = {
    nodes: {
      registerType(type, ctor) {
        assert.equal(type, 'feiertageDE');
        NodeConstructor = ctor;
      },
      createNode(nodeInstance) {
        const emitter = new EventEmitter();
        Object.assign(nodeInstance, {
          on: emitter.on.bind(emitter),
          emit: emitter.emit.bind(emitter),
          send(msg) {
            sent.push(msg);
          },
        });
      },
    },
  };

  feiertageModule(RED);
  const instance = new NodeConstructor(createDefaultConfig(configOverrides));

  return {
    sendInput(payload) {
      sent.length = 0;
      instance.emit('input', { payload });
      return [...sent];
    },
    getSent() {
      return [...sent];
    },
    clearSent() {
      sent.length = 0;
    },
    close() {
      instance.emit('close');
    },
  };
}

function withFakeTime(year, month, day, fn) {
  const localMidday = new Date(year, month - 1, day, 12, 0, 0);
  mock.timers.enable({ apis: ['Date', 'setInterval'], now: localMidday });
  try {
    return fn(mock.timers);
  } finally {
    mock.timers.reset();
  }
}

describe('feiertageDE node - isTodayHoliday and todayHoliday', () => {
  it('returns boolean payload plus holidayName and holiday object for isTodayHoliday on New Year', () => {
    withFakeTime(2026, 1, 1, () => {
      const harness = createNodeHarness();
      try {
        const [msg] = harness.sendInput('isTodayHoliday');
        assert.equal(msg.payload, true);
        assert.equal(msg.holidayName, 'Neujahr');
        assert.deepEqual(msg.holiday, {
          id: 'New Year',
          name: 'Neujahr',
          dateObj: new Date('2026-01-01T00:00:00.000Z'),
          dateDE: '01.01.2026',
        });
      } finally {
        harness.close();
      }
    });
  });

  it('respects custom holiday names configured in node settings', () => {
    withFakeTime(2026, 10, 3, () => {
      const harness = createNodeHarness({ tagDerDeutschenEinheitName: 'German Unity Day' });
      try {
        const [isTodayMsg] = harness.sendInput('isTodayHoliday');
        assert.equal(isTodayMsg.payload, true);
        assert.equal(isTodayMsg.holidayName, 'German Unity Day');
        assert.equal(isTodayMsg.holiday.name, 'German Unity Day');

        const [todayMsg] = harness.sendInput('todayHoliday');
        assert.deepEqual(todayMsg.payload, {
          id: 'Tag der Deutschen Einheit',
          name: 'German Unity Day',
          dateObj: new Date('2026-10-03T00:00:00.000Z'),
          dateDE: '03.10.2026',
        });
      } finally {
        harness.close();
      }
    });
  });

  it('returns null details on a regular non-holiday day', () => {
    withFakeTime(2026, 7, 15, () => {
      const harness = createNodeHarness();
      try {
        const [isTodayMsg] = harness.sendInput('isTodayHoliday');
        assert.deepEqual(isTodayMsg, {
          payload: false,
          holidayName: null,
          holiday: null,
        });

        const [todayMsg] = harness.sendInput('todayHoliday');
        assert.deepEqual(todayMsg, { payload: null });
      } finally {
        harness.close();
      }
    });
  });

  it('returns false/null when the holiday is disabled or all holidays are disabled', () => {
    withFakeTime(2026, 10, 31, () => {
      const disabledOne = createNodeHarness({ halloween: false });
      try {
        const [isTodayMsg] = disabledOne.sendInput('isTodayHoliday');
        assert.deepEqual(isTodayMsg, {
          payload: false,
          holidayName: null,
          holiday: null,
        });

        const [todayMsg] = disabledOne.sendInput('todayHoliday');
        assert.deepEqual(todayMsg, { payload: null });
      } finally {
        disabledOne.close();
      }

      const disabledAll = createNodeHarness(createAllDisabledConfig());
      try {
        const [isTodayMsg] = disabledAll.sendInput('isTodayHoliday');
        assert.deepEqual(isTodayMsg, {
          payload: false,
          holidayName: null,
          holiday: null,
        });

        const [todayMsg] = disabledAll.sendInput('todayHoliday');
        assert.deepEqual(todayMsg, { payload: null });
      } finally {
        disabledAll.close();
      }
    });
  });

  it('supports array output mode for both todayHoliday and isTodayHoliday', () => {
    withFakeTime(2026, 12, 25, () => {
      const harness = createNodeHarness({ array: true });
      try {
        const expectedArray = [
          'First day of Christmas',
          '1. Weihnachtsfeiertag',
          new Date('2026-12-25T00:00:00.000Z'),
          '25.12.2026',
        ];

        const [isTodayMsg] = harness.sendInput('isTodayHoliday');
        assert.equal(isTodayMsg.payload, true);
        assert.equal(isTodayMsg.holidayName, '1. Weihnachtsfeiertag');
        assert.deepEqual(isTodayMsg.holiday, expectedArray);

        const [todayMsg] = harness.sendInput('todayHoliday');
        assert.deepEqual(todayMsg.payload, expectedArray);
      } finally {
        harness.close();
      }
    });
  });

  it('works for Easter-based movable holidays like Karfreitag', () => {
    withFakeTime(2026, 4, 3, () => {
      const harness = createNodeHarness();
      try {
        const [todayMsg] = harness.sendInput('todayHoliday');
        assert.deepEqual(todayMsg.payload, {
          id: 'Karfreitag',
          name: 'Karfreitag',
          dateObj: new Date('2026-04-03T00:00:00.000Z'),
          dateDE: '03.04.2026',
        });
      } finally {
        harness.close();
      }
    });
  });

  it('works for enabled custom own holidays', () => {
    withFakeTime(2026, 7, 15, () => {
      const harness = createNodeHarness({
        ownHoliday1: true,
        ownHoliday1Day: 15,
        ownHoliday1Month: 7,
        ownHoliday1Name: 'Firmenjubiläum',
      });
      try {
        const [isTodayMsg] = harness.sendInput('isTodayHoliday');
        assert.equal(isTodayMsg.payload, true);
        assert.equal(isTodayMsg.holidayName, 'Firmenjubiläum');
        assert.deepEqual(isTodayMsg.holiday, {
          id: 'Firmenjubiläum',
          name: 'Firmenjubiläum',
          dateObj: '2026-07-15',
          dateDE: '15.07.2026',
        });

        const [todayMsg] = harness.sendInput('todayHoliday');
        assert.deepEqual(todayMsg.payload, {
          id: 'Firmenjubiläum',
          name: 'Firmenjubiläum',
          dateObj: '2026-07-15',
          dateDE: '15.07.2026',
        });
      } finally {
        harness.close();
      }
    });
  });

  it('returns a fresh copy so downstream mutations do not corrupt internal state', () => {
    withFakeTime(2026, 5, 1, () => {
      const harness = createNodeHarness();
      try {
        const [first] = harness.sendInput('todayHoliday');
        first.payload.name = 'Mutated';

        const [second] = harness.sendInput('todayHoliday');
        assert.equal(second.payload.name, '1. Mai');
      } finally {
        harness.close();
      }
    });
  });

  it('detects a holiday immediately after midnight rollover before the 60s interval ticks', () => {
    withFakeTime(2026, 12, 30, (timers) => {
      const harness = createNodeHarness();
      try {
        assert.equal(harness.sendInput('isTodayHoliday')[0].payload, false);
        assert.equal(harness.sendInput('todayHoliday')[0].payload, null);

        timers.setTime(new Date(2026, 11, 31, 0, 0, 10).valueOf());

        const [isTodayMsg] = harness.sendInput('isTodayHoliday');
        assert.equal(isTodayMsg.payload, true);
        assert.equal(isTodayMsg.holidayName, 'Silvester');

        const [todayMsg] = harness.sendInput('todayHoliday');
        assert.equal(todayMsg.payload.name, 'Silvester');
        assert.equal(todayMsg.payload.dateDE, '31.12.2026');
      } finally {
        harness.close();
      }
    });
  });

  it('updates weiberfastnacht.dateDE properly when rolling over to the next year', () => {
    withFakeTime(2026, 6, 1, () => {
      const harness = createNodeHarness(createAllDisabledConfig({ weiberfastnacht: true }));
      try {
        const [nextMsg] = harness.sendInput('nextHoliday');
        assert.equal(nextMsg.payload.id, 'Weiberfastnacht');
        assert.equal(nextMsg.payload.dateDE, '04.02.2027');
        assert.equal('datedE' in nextMsg.payload, false);
      } finally {
        harness.close();
      }
    });
  });

  it('emits holidayName and holiday on automatic dailyOutput at midnight', () => {
    const beforeMidnight = new Date(2026, 11, 24, 23, 59, 0);
    mock.timers.enable({ apis: ['Date', 'setInterval'], now: beforeMidnight });
    const harness = createNodeHarness({ dailyOutput: true });
    try {
      harness.clearSent();
      mock.timers.tick(60000);
      const messages = harness.getSent();
      assert.equal(messages.length, 1);
      assert.equal(messages[0].payload, true);
      assert.equal(messages[0].holidayName, '1. Weihnachtsfeiertag');
      assert.deepEqual(messages[0].holiday, {
        id: 'First day of Christmas',
        name: '1. Weihnachtsfeiertag',
        dateObj: new Date('2026-12-25T00:00:00.000Z'),
        dateDE: '25.12.2026',
      });
    } finally {
      harness.close();
      mock.timers.reset();
    }
  });

  it('keeps existing commands working without regression', () => {
    withFakeTime(2026, 12, 30, () => {
      const harness = createNodeHarness();
      try {
        const [tomorrowMsg] = harness.sendInput('isTomorrowHoliday');
        assert.equal(tomorrowMsg.payload, true);

        const [nextMsg] = harness.sendInput('nextHoliday');
        assert.equal(nextMsg.payload.name, 'Silvester');

        const [daysMsg] = harness.sendInput('daysUntilNextHoliday');
        assert.equal(daysMsg.payload, 1);

        const [defaultMsg] = harness.sendInput('unknownCommand');
        assert.equal(defaultMsg.payload, false);
        assert.equal(defaultMsg.holidayName, null);
      } finally {
        harness.close();
      }
    });
  });
});
