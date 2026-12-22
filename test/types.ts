// The index.d.ts (path-to-regexp 9.0.1's own declarations) and the
// implementation's types must describe the same API: each is assignable to
// the other.
import p = require('..')
import implementation = require('../src/index')

const parse1: typeof implementation.parse = p.parse
const parse2: typeof p.parse = implementation.parse
const compile1: typeof implementation.compile = p.compile
const compile2: typeof p.compile = implementation.compile
const match1: typeof implementation.match = p.match
const match2: typeof p.match = implementation.match
const toRegexp1: typeof implementation.pathToRegexp = p.pathToRegexp
const toRegexp2: typeof p.pathToRegexp = implementation.pathToRegexp
const stringify1: typeof implementation.stringify = p.stringify
const stringify2: typeof p.stringify = implementation.stringify
const PathError1: typeof implementation.PathError = p.PathError
const PathError2: typeof p.PathError = implementation.PathError
void [parse1, parse2, compile1, compile2, match1, match2, toRegexp1, toRegexp2, stringify1, stringify2]
void [PathError1, PathError2]

const t1: implementation.Token = {} as p.Token
const t2: p.Token = {} as implementation.Token
const k1: implementation.Key = {} as p.Key
const k2: p.Key = {} as implementation.Key
const d1: implementation.TokenData = {} as p.TokenData
const d2: p.TokenData = {} as implementation.TokenData
const m1: implementation.MatchOptions = {} as p.MatchOptions
const m2: p.MatchOptions = {} as implementation.MatchOptions
const c1: implementation.CompileOptions = {} as p.CompileOptions
const c2: p.CompileOptions = {} as implementation.CompileOptions
const r1: implementation.MatchResult<implementation.ParamData> = {} as p.MatchResult<p.ParamData>
const r2: p.MatchResult<p.ParamData> = {} as implementation.MatchResult<implementation.ParamData>
void [t1, t2, k1, k2, d1, d2, m1, m2, c1, c2, r1, r2]

// what code typed against path-to-regexp 9.0.1 writes (Express's router among it)
const fn: p.MatchFunction<{ id: string }> = p.match<{ id: string }>('/user/:id', {
  decode: decodeURIComponent,
  end: false
})
const found = fn('/user/1')
const id: string | undefined = found ? found.params.id : undefined
const data: p.TokenData = p.parse('/a{/:b}')
const tokens: readonly p.Token[] = data.tokens
const toPath: (params?: p.ParamData) => string = p.compile('/:a/*b')
const built: string = toPath({ a: 'x', b: ['y', 'z'] })
const { regexp, keys }: { regexp: RegExp; keys: p.Key[] } = p.pathToRegexp(['/a', '/b/:c'], { sensitive: true })
// 9.0 has no TokenData class: token data is a plain object
const text: string = p.stringify({ tokens, originalPath: '/a{/:b}' })
const err: TypeError = new p.PathError('message', undefined)
void [id, built, regexp, keys, text, err]
