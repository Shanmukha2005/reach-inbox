import { Client } from '@elastic/elasticsearch';
import { config } from '../config/index.js';

const client = new Client({ node: config.elasticsearch.node });
const INDEX_NAME = config.elasticsearch.indexName;
export async function setupIndex() {
  const indexExists = await client.indices.exists({ index: INDEX_NAME });
  if (!indexExists.body) {
    await client.indices.create({
      index: INDEX_NAME,
      body: {
        mappings: {
          properties: {
            subject: { type: 'text' },
            body: { type: 'text' },
            accountId: { type: 'keyword' },
            folder: { type: 'keyword' },
            from: { type: 'text' },
            to: { type: 'text' },
            date: { type: 'date' },
            aiCategory: { type: 'keyword' },
          },
        },
      },
    });
    console.log(`Created Elasticsearch index: ${INDEX_NAME}`);
  }
}

export async function indexEmail(email) {
  await client.index({
    index: INDEX_NAME,
    id: email.id,
    body: email,
  });
  console.log(`Indexed email ID: ${email.id}`);
}

export async function searchEmails(query, filters = {}) {
  const mustClauses = [];
  if (query) {
    mustClauses.push({
      multi_match: {
        query: query,
        fields: ['subject', 'body', 'from'],
      },
    });
  }

  const filterClauses = [];
  if (filters.accountId) {
    filterClauses.push({ term: { 'accountId.keyword': filters.accountId } });
  }

  const { body } = await client.search({
    index: INDEX_NAME,
    body: {
      query: {
        bool: {
          must: mustClauses,
          filter: filterClauses,
        },
      },
    },
  });
  return body.hits.hits.map(hit => hit._source);
}
export async function getEmailById(id) {
}