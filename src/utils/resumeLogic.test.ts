import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUILT_IN_TEMPLATES,
  INITIAL_RESUME_DATA,
  TWO_PAGE_EXTENDED_RESUME_DATA,
  reorderSectionList,
  moveSectionByDelta,
  paginateResumeData,
  serializeResumeBundle,
  parseAndValidateResumeBundle,
} from './resumeLogic';

test('3 built-in templates have genuinely distinct architectural configurations', () => {
  assert.equal(BUILT_IN_TEMPLATES.length, 3);
  const [t1, t2, t3] = BUILT_IN_TEMPLATES;
  assert.notEqual(t1.layout.fontPairing, t2.layout.fontPairing);
  assert.notEqual(t2.layout.fontPairing, t3.layout.fontPairing);
  assert.notEqual(t1.layout.headerStyle, t2.layout.headerStyle);
  assert.equal(t3.layout.columns, 'sidebar-split');
  assert.equal(t1.layout.columns, 'single');
});

test('section drag-and-drop and delta reordering preserves all sections in new order', () => {
  const initial = INITIAL_RESUME_DATA.sectionOrder;
  const reordered = reorderSectionList(initial, 0, 2);
  assert.equal(reordered[2], 'summary');
  assert.equal(reordered[0], 'experience');
  assert.equal(reordered.length, initial.length);

  const movedUp = moveSectionByDelta(reordered, 'summary', -1);
  assert.equal(movedUp[1], 'summary');
});

test('standard resume fits cleanly on 1 A4 page while extended resume breaks cleanly across 2 A4 pages across all 3 templates', () => {
  for (const tpl of BUILT_IN_TEMPLATES) {
    const singlePageResult = paginateResumeData(INITIAL_RESUME_DATA, tpl.layout);
    assert.equal(
      singlePageResult.length,
      1,
      `Template ${tpl.name} should fit standard resume on 1 page`
    );
    assert.equal(singlePageResult[0].pageNumber, 1);
    assert.equal(singlePageResult[0].includeHeader, true);

    const multiPageResult = paginateResumeData(
      TWO_PAGE_EXTENDED_RESUME_DATA,
      tpl.layout
    );
    assert.ok(
      multiPageResult.length >= 2,
      `Template ${tpl.name} should break extended resume across at least 2 pages`
    );
    assert.equal(multiPageResult[0].includeHeader, true);
    assert.equal(multiPageResult[1].includeHeader, false);
    assert.ok(
      multiPageResult[1].mainSlices.length > 0,
      `Template ${tpl.name} Page 2 should contain overflowing section slices`
    );
  }
});

test('JSON save and load round-trip restores resume data, section order, and custom templates losslessly', () => {
  const customOrder = reorderSectionList(INITIAL_RESUME_DATA.sectionOrder, 1, 3);
  const modifiedData = {
    ...INITIAL_RESUME_DATA,
    personal: {
      ...INITIAL_RESUME_DATA.personal,
      fullName: 'Marcus Sterling',
    },
    sectionOrder: customOrder,
  };

  const customLayout = {
    ...BUILT_IN_TEMPLATES[1].layout,
    accentColor: '#9A3412',
  };

  const jsonStr = serializeResumeBundle(
    modifiedData,
    'executive-serif',
    customLayout,
    []
  );

  const restored = parseAndValidateResumeBundle(jsonStr);
  assert.equal(restored.resumeData.personal.fullName, 'Marcus Sterling');
  assert.deepEqual(restored.resumeData.sectionOrder, customOrder);
  assert.equal(restored.activeTemplateId, 'executive-serif');
  assert.equal(restored.customLayout?.accentColor, '#9A3412');
});
