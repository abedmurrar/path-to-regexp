// The index.d.ts (path-to-regexp 8.4.2's own declarations) and the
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
const TokenData1: typeof implementation.TokenData = p.TokenData
const TokenData2: typeof p.TokenData = implementation.TokenData
const PathError1: typeof implementation.PathError = p.PathError
const PathError2: typeof p.PathError = implementation.PathError
void [parse1, parse2, compile1, compile2, match1, match2, toRegexp1, toRegexp2, stringify1, stringify2]
void [TokenData1, TokenData2, PathError1, PathError2]

const t1: implementation.Token = {} as p.Token
const t2: p.Token = {} as implementation.Token
const k1: implementation.Keys = [] as p.Keys
const k2: p.Keys = [] as implementation.Keys
const m1: implementation.MatchOptions = {} as p.MatchOptions
const m2: p.MatchOptions = {} as implementation.MatchOptions
const c1: implementation.CompileOptions = {} as p.CompileOptions
const c2: p.CompileOptions = {} as implementation.CompileOptions
const r1: implementation.MatchResult<implementation.ParamData> = {} as p.MatchResult<p.ParamData>
const r2: p.MatchResult<p.ParamData> = {} as implementation.MatchResult<implementation.ParamData>
void [t1, t2, k1, k2, m1, m2, c1, c2, r1, r2]

// what code typed against path-to-regexp 8.4.2 writes (Express's router among it)
const fn: p.MatchFunction<{ id: string }> = p.match<{ id: string }>('/user/:id', {
  decode: decodeURIComponent,
  end: false
})
const found = fn('/user/1')
const id: string | undefined = found ? found.params.id : undefined
const data: p.TokenData = p.parse('/a{/:b}')
const tokens: p.Token[] = data.tokens
const toPath: (params?: p.ParamData) => string = p.compile('/:a/*b')
const built: string = toPath({ a: 'x', b: ['y', 'z'] })
const { regexp, keys }: { regexp: RegExp; keys: p.Keys } = p.pathToRegexp(['/a', '/b/:c'], { sensitive: true })
const text: string = p.stringify(new p.TokenData(tokens, '/a{/:b}'))
const err: TypeError = new p.PathError('message', undefined)
void [id, built, regexp, keys, text, err]
