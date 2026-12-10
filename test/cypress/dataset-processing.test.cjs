const assert = require('node:assert/strict')
const test = require('node:test')
const { waitForDatasetProcessing } = require('../../cypress/support/dataset-processing.cjs')

const apiUrl = 'http://localhost:4000/api'
const headers = { Authorization: 'Bearer local-test-value' }
const receipt = (text, attribute = '') => ({ text: () => text, attr: () => attribute })
const result = (state, status = 200) => ({ status, body: { status: state } })

function localCommands(responses) {
  const requests = []
  const delays = []
  const cy = {
    request(options) {
      requests.push(options)
      const response = responses.shift()
      assert.ok(response, 'unexpected extra request')
      return Promise.resolve(response)
    },
    wait(ms) {
      delays.push(ms)
      return Promise.resolve()
    }
  }
  return { cy, requests, delays }
}

test('waits through pending states for HTTP 200 and completed on the uploaded ID', async () => {
  const { cy, requests, delays } = localCommands([
    { status: 200, body: { jobId: 'job-1' } },
    result('processing'), result('completed', 503), result('completed')
  ])
  await waitForDatasetProcessing(cy, apiUrl, receipt('   ', 'batch 7'), headers)
  const base = apiUrl + '/datasets/batch%207/'
  assert.deepEqual(requests.map(r => r.url), ['status', 'processing', 'processing', 'processing'].map(path => base + path))
  assert.ok(requests.every(r => r.method === 'GET' && r.headers === headers && r.failOnStatusCode === false))
  assert.deepEqual(delays, [2000, 2000])
})

test('fails immediately when the service reports a processing failure', async () => {
  const { cy, requests, delays } = localCommands([result('ready'), result('failed')])
  await assert.rejects(waitForDatasetProcessing(cy, apiUrl, receipt('batch-2'), {}), /batch-2 processing failed/)
  assert.equal(requests.length, 2)
  assert.deepEqual(delays, [])
})

test('stops after exactly 30 incomplete processing requests', async () => {
  const { cy, requests, delays } = localCommands([result('ready'), ...Array.from({ length: 30 }, () => result('processing'))])
  await assert.rejects(waitForDatasetProcessing(cy, apiUrl, receipt('batch-3'), {}), /did not complete after 30/)
  assert.equal(requests.length, 31)
  assert.deepEqual(delays, Array(29).fill(2000))
})

test('fails before making requests if the upload receipt has no ID', () => {
  const { cy, requests } = localCommands([])
  assert.throws(() => waitForDatasetProcessing(cy, apiUrl, receipt('  ', '  '), {}), /no dataset ID/)
  assert.equal(requests.length, 0)
})
