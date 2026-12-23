import * as ort from 'onnxruntime-web'
import { readFileSync, writeFileSync } from 'node:fs'
import { createEncoder } from '../src/encoder.js'
import { responses } from '../src/responses.js'

const read = file => readFileSync('public/minilm/' + file)
const encode = await createEncoder(ort, read('model_quantized.onnx'),
  JSON.parse(read('tokenizer.json')), JSON.parse(read('tokenizer_config.json')))
const vectors = {}
for (const { examples } of responses) {
  for (const example of examples) {
    const vector = await encode(example)
    vectors[example] = Array.from(vector, x => Math.round(x*10000))
  }
}
writeFileSync('public/minilm/examples.json', JSON.stringify(vectors))
