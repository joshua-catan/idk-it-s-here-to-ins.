import * as ort from 'onnxruntime-web/wasm'
import wasm from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url'
import { createEncoder } from './encoder.js'

const files = globalThis.paxModel
if (files) ort.env.wasm.wasmBinary = files.wasm
else ort.env.wasm.wasmPaths = { wasm }
async function load(name) {
  if (files) return files[name]
  const res = await fetch(new URL('../minilm/' + name, self.location.href))
  if (!res.ok) throw new Error('Could not load MiniLM')
  return name.endsWith('.json') ? res.json() : new Uint8Array(await res.arrayBuffer())
}

async function setup() {
  const [model, vocabulary, config, examples] = await Promise.all([
    load('model_quantized.onnx'), load('tokenizer.json'), load('tokenizer_config.json'), load('examples.json'),
  ])
  const encode = await createEncoder(ort, model, vocabulary, config)
  return { encode, examples }
}

let ready
self.onmessage = async ({data}) => {
  try {
    ready ??= setup()
    const { encode, examples } = await ready
    const vector = await encode(data)
    const scores = {}
    for (const [example, reference] of Object.entries(examples)) {
      scores[example] = vector.reduce((sum, value, i) => sum + value * reference[i], 0) / 10000
    }
    self.postMessage(scores)
  } catch {
    self.postMessage(null)
  }
}
