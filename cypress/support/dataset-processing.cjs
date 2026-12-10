// The UI has rendered the upload receipt before the processing requests begin.
function waitForDatasetProcessing(cy, apiUrl, receipt, headers) {
  const id = receipt.text().trim() || (receipt.attr('data-id') || '').trim()
  if (!id) throw new Error('Upload receipt contains no dataset ID')

  const base = `${apiUrl}/datasets/${encodeURIComponent(id)}`
  function read(resource) {
    return cy.request({ method: 'GET', url: `${base}/${resource}`, headers, failOnStatusCode: false })
  }

  function poll(attempt) {
    return read('processing').then(({ status, body }) => {
      if (status === 200 && body?.status === 'completed') return
      if (body?.status === 'failed') throw new Error(`Dataset ${id} processing failed`)
      if (attempt === 30) throw new Error(`Dataset ${id} did not complete after 30 processing requests`)
      return cy.wait(2000).then(() => poll(attempt + 1))
    })
  }

  return read('status').then(() => poll(1))
}

module.exports = { waitForDatasetProcessing }
