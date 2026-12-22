import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixtures } from '../lib/fixtures.ts';
import { validateDataset } from '../lib/validation.ts';
import { serializeJsonLd, termCanonical, termStructuredData } from '../lib/metadata.ts';
import { findTerm } from '../lib/repository.ts';
import type { Dataset } from '../lib/model.ts';

test('synthetic fixture integrity', () => assert.deepEqual(validateDataset(fixtures), []));
test('duplicates, dangling references and self-links reported', () => {
  const broken: Dataset = {
    ...fixtures,
    terms: [...fixtures.terms, {...fixtures.terms[0], category:'absent', source:'absent'}],
    aliases: [...fixtures.aliases, fixtures.aliases[0], {term:'missing',label:' '}],
    relations: [...fixtures.relations, fixtures.relations[0], {from:'aru',to:'aru',type:'related'}, {from:'aru',to:'missing',type:'related'}],
  };
  const codes = validateDataset(broken).map(i => i.code);
  for (const expected of ['DUPLICATE_SLUG','MISSING_CATEGORY','MISSING_SOURCE','DUPLICATE_ALIAS','MISSING_ALIAS_TERM','EMPTY_ALIAS','DUPLICATE_RELATION','SELF_RELATION','MISSING_RELATION_ENDPOINT']) assert.ok(codes.includes(expected), expected);
});
test('draft is not addressable through public repository', () => assert.equal(findTerm('mira'), undefined));
test('structured data canonical is reserved and script serialization is safe', () => {
  const data = termStructuredData(fixtures.terms[0]);
  assert.equal(data.url, termCanonical('aru'));
  assert.equal(data.url, 'https://example.invalid/term/aru');
  assert.equal(data['@type'], 'DefinedTerm');
  const encoded = serializeJsonLd({ value:'</script>\u2028\u2029' });
  assert.ok(!encoded.includes('<'));
  assert.deepEqual(JSON.parse(encoded), { value:'</script>\u2028\u2029' });
});
