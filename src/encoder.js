import { Tokenizer } from '@huggingface/tokenizers'

// MiniLM returns one vector per token. Mean pool and normalize each passage
// so its dot product with an example is their cosine similarity.
export async function createEncoder(ort, model, vocabulary, config) {
  ort.env.wasm.numThreads = 1
  const tokenizer = new Tokenizer(vocabulary, config)
  const session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] })
  return async text => {
    const ids = tokenizer.encode(text).ids.slice(1, -1)
    const pooled = new Float32Array(384)
    while (ids.length) {
      const tokens = [101, ...ids.splice(0, 254), 102]
      const tensor = values => new ort.Tensor('int64', BigInt64Array.from(values, BigInt), [1, tokens.length])
      const outputs = await session.run({
        input_ids: tensor(tokens),
        token_type_ids: tensor(tokens.map(() => 0)),
        attention_mask: tensor(tokens.map(() => 1)),
      })
      const data = outputs.last_hidden_state.data
      for (let i = 0; i < data.length; i++) pooled[i % pooled.length] += data[i]
      for (const output of Object.values(outputs)) output.dispose()
    }
    const length = Math.hypot(...pooled) || 1
    return pooled.map(value => value / length)
  }
}
