import React, {useLayoutEffect, useRef} from 'react'
import {CaseSensitive, Search, X} from 'lucide-react'

const limit = 150

function find(files, query, matchCase) {
  if (!query) return []
  const literal = query.replace(/[.*+?^$()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(literal, matchCase ? 'g' : 'gi')
  const hits = []
  for (const [file, text] of Object.entries(files)) {
    const lines = text.split(/\r\n?|\n/)
    for (const [index, line] of lines.entries()) {
      for (const match of line.matchAll(pattern)) {
        hits.push({file, line: index + 1, column: match.index + 1, length: match[0].length})
        if (hits.length > limit) return hits
      }
    }
  }
  return hits
}

function Locations({files, hits, jump, label}) {
  const lines = new Map()
  return hits.slice(0, limit).map(hit => {
    const {file, line, column, length} = hit
    if (!lines.has(file)) lines.set(file, files[file].split(/\r\n?|\n/))
    const text = lines.get(file)[line - 1]
    const start = column - 1, end = start + length
    const location = file + ':' + line + ':' + column
    return <button key={location} className="sourceHit" onClick={() => jump(hit)}>
      <span>{label}{location}</span>
      <code>{text.slice(Math.max(0, start - 36), start).trimStart()}<mark>{text.slice(start, end)}</mark>{text.slice(end, end + 80)}</code>
    </button>
  })
}

export function FindPanel({files, search, update, jump, close}) {
  const field = useRef()
  const {query, matchCase, request} = search
  const hits = find(files, query, matchCase)
  useLayoutEffect(() => {
    field.current.focus()
    field.current.select()
  }, [request])
  return <div className="navigationPanel" onKeyDown={e => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      close()
    }
  }}>
    <div className="findBar">
      <Search/>
      <input ref={field} aria-label="Find in files" placeholder="Find in files" value={query}
        onChange={e => update({...search, query: e.target.value})}
        onKeyDown={e => {
          if (e.key === 'Enter' && hits.length) {
            e.preventDefault()
            jump(hits[0])
          }
        }}/>
      <button title="Match case" aria-pressed={matchCase} className={matchCase ? 'chosen' : ''}
        onClick={() => update({...search, matchCase: !matchCase})}><CaseSensitive/></button>
      <button title="Close search" onClick={close}><X/></button>
    </div>
    <div role="status">{!query ? 'Search all C# files in this workspace.' :
      hits.length > limit ? 'Showing the first ' + limit + ' matches' :
      hits.length === 0 ? 'No matches' : hits.length + (hits.length === 1 ? ' match' : ' matches')}</div>
    <Locations files={files} hits={hits} jump={jump}/>
  </div>
}

export function SymbolPanel({files, inspection, jump, inspect, busy}) {
  const {symbol, message} = inspection?.files === files ? inspection : {}
  return <div className="navigationPanel">
    <div className="symbolBar">
      <button onClick={() => inspect()} disabled={busy}>Inspect cursor</button>
      {symbol && <strong>{symbol.kind} · <code>{symbol.signature}</code></strong>}
    </div>
    {!symbol ? <div role="status">{message || 'Place the cursor on a C# name. Press F12 for its definition or Shift+F12 for references.'}</div> : <>
      {symbol.definitions.length ?
        <Locations files={files} hits={symbol.definitions} jump={jump} label="Definition · "/> :
        <div>Definition outside this workspace.</div>}
      <div>{symbol.uses.length} {symbol.uses.length === 1 ? 'reference' : 'references'} in this workspace{symbol.uses.length > limit && ' (first ' + limit + ' shown)'}</div>
      <Locations files={files} hits={symbol.uses} jump={jump}/>
    </>}
  </div>
}
