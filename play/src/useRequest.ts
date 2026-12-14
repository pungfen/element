import { ref, type Ref } from 'vue'

export interface components {
  TodoDto: {
    id?: number
  }
}

export interface paths {
  '/api/todos': {
    get: {
      query: unknown
      response: Response<components['TodoDto']>
    }
  }
}
type AreAllPropertiesOptional<
  T,
  U = {
    [K in keyof T]-?: undefined extends T[K] ? true : false
  },
> = U[keyof U] extends true ? true : false
type CouldBeArray<T> = T | T[]
type HttpMethod = RequestInit['method']
type IfNever<T, Y = true, N = false> = [T] extends [never] ? Y : N

type IRequestInit<O> = ResolveInitData<ResolveData<ResolveResponse<O>>> &
  ResolveInitPath<ResolvePath<O>> &
  ResolveInitQuery<ResolveQuery<O>> & { immediate?: boolean }

type ResolveData<O> = O extends { data: Array<infer D> } ? D : never
type ResolveInitData<RD> = { data?: CouldBeArray<RD> }
type ResolveInitPath<PT> = IfNever<PT, object, { path: PT }>

type ResolveInitQuery<QR> = IfNever<
  QR,
  object,
  AreAllPropertiesOptional<QR> extends true ? { query?: QR } : { query: QR }
>
type ResolvePath<O> = O extends { path?: infer P } ? P : never
type ResolveQuery<O> = O extends { query?: infer QR } ? QR : never
type ResolveResponse<O> = O extends { response?: infer R } ? R : never

type Response<T> = {
  data: T[]
}

export const useRequest = <
  U extends keyof paths,
  M extends HttpMethod & keyof paths[U],
  I extends IRequestInit<paths[U][M]>,
>(
  url: U,
  method: M,
  init: I,
) => {
  const path = ref('path' in init ? init.path : undefined) as Ref<
    'path' extends keyof I ? ResolvePath<paths[U][M]> : undefined
  >

  const query = ref('query' in init ? init.query : undefined) as Ref<
    'query' extends keyof I ? ResolveQuery<paths[U][M]> : undefined
  >

  type RD = ResolveData<ResolveResponse<paths[U][M]>>
  const data = ref('data' in init ? init.data : []) as Ref<
    'data' extends keyof I ? (I['data'] extends RD[] ? RD[] : RD) : RD[]
  >

  const error = ref<unknown>(null)
  const isFetching = ref(false)

  const execute = async () => {
    isFetching.value = true
    try {
      await (
        await fetch(url, {
          headers: { 'Content-Type': 'application/json' },
          method,
        })
      ).json()
    } catch (err) {
      error.value = err
    } finally {
      isFetching.value = false
    }
  }

  const immediate = init.immediate ?? true
  if (immediate) {
    void execute()
  }

  const shell = { data, isFetching, path, query, url }
  return {
    ...shell,
  }
}
