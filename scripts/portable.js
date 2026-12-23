import { build } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

// The portable file must work with file://, where module imports and fetches
// for sibling files are often blocked. Bundle the two execution contexts
// separately, then embed the worker and its model for use on demand.
const result = await build({
  base: '/',
  build: {
    write: false,
    assetsInlineLimit: 0,
    modulePreload: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})

const { output } = Array.isArray(result) ? result[0] : result
function asset(suffix) {
  const entry = output.find(o => o.fileName.endsWith(suffix))
  if (!entry) throw Error('Missing build output for ' + suffix)
  return entry.source ?? entry.code
}
const encode = data => Buffer.from(data).toString('base64')
const file = async name => encode(await readFile('public/' + name))
const script = output.find(o => o.isEntry).code
const worker = output.find(o => o.fileName.includes('match.worker-')).source
const model = {
  wasm: encode(asset('.wasm')),
  'model_quantized.onnx': await file('minilm/model_quantized.onnx'),
}
for (const name of ['tokenizer.json', 'tokenizer_config.json', 'examples.json']) {
  model[name] = JSON.parse(await readFile('public/minilm/' + name, 'utf8'))
}
const workerSource = [
  'self.paxModel = ' + JSON.stringify(model) + ';',
  'for (const k of ["wasm","model_quantized.onnx"]) {',
  ' const data = atob(self.paxModel[k]); const bytes = new Uint8Array(data.length);',
  ' for (let index=0;index<data.length;index++) bytes[index] = data.charCodeAt(index);',
  ' self.paxModel[k] = bytes;',
  '}',
  // Classic blob workers work from file URLs without a module origin.
  Buffer.from(worker).toString().replaceAll('import.meta.url', 'self.location.href'),
].join('\n')

let css = asset('.css').toString()
for (const item of output.filter(o => /\.woff2?$/.test(o.fileName))) {
  css = css.replaceAll('/' + item.fileName, 'data:font/' + item.fileName.split('.').pop() + ';base64,' + encode(item.source))
}
const media = {}
for (const name of ['starlight.png','starlight-mobile.png','scenes/0.png','scenes/1.png','scenes/2.png','scenes/3.png',
  'love is in the air , pt 2 ( best part looped + slowed ).mp3']) {
  media[name] = 'data:' + (name.endsWith('mp3') ? 'audio/mpeg' : 'image/png') + ';base64,' + await file(name)
}
for (const name of ['starlight.png','starlight-mobile.png']) css = css.replaceAll('/' + name, media[name])
const html = (await readFile('index.html','utf8'))
  .replace('/pax.svg', 'data:image/svg+xml;base64,' + await file('pax.svg'))
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(/<script type="module".*?<\/script>/, () => [
    '<script type="module">',
    'globalThis.paxMedia = ' + JSON.stringify(media) + ';',
    'globalThis.paxMedia.worker = URL.createObjectURL(new Blob([' + JSON.stringify(workerSource) + '],{type:"text/javascript"}));',
    script,
  ].join('\n').replace(/<\/script/gi, '<\\/script') + '\n</script>')
await mkdir('portable', {recursive:true})
await writeFile('portable/Love Is Always There.html', html)
