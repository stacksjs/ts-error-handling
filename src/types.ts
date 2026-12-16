export interface ErrorHandlingConfig {
  verbose: boolean
}

// Core Result types inspired by Rust and neverthrow
export type Result<T, E> = Ok<T, E> | Err<T, E>

export interface Ok<T, E> {
  readonly isOk: true
  readonly isErr: false
  readonly value: T
  readonly _tag: 'Ok'

  map: <U>(fn: (value: T) => U) => Ok<U, E>
  mapErr: <F>(_fn: (error: E) => F) => Ok<T, F>
  andThen: <U, F = E>(fn: (value: T) => Result<U, F>) => Result<U, E | F>
  orElse: <U = T, F = never>(_fn: (error: E) => Result<U, F>) => Ok<T | U, F>
  match: <U, V = U>(patterns: { ok: (value: T) => U, err: (error: E) => V }) => U | V
  unwrap: () => T
  unwrapOr: <U = T>(_defaultValue: U) => T | U
  unwrapOrElse: <U = T>(_fn: (error: E) => U) => T | U
  expect: (_msg: string) => T
}

export interface Err<T, E> {
  readonly isOk: false
  readonly isErr: true
  readonly error: E
  readonly _tag: 'Err'

  map: <U>(_fn: (value: T) => U) => Err<U, E>
  mapErr: <F>(fn: (error: E) => F) => Err<T, F>
  andThen: <U, F = E>(_fn: (value: T) => Result<U, F>) => Err<U, E | F>
  orElse: <U = T, F = never>(fn: (error: E) => Result<U, F>) => Result<T | U, F>
  match: <U, V = U>(patterns: { ok: (value: T) => U, err: (error: E) => V }) => U | V
  unwrap: () => never
  unwrapOr: <U = T>(defaultValue: U) => T | U
  unwrapOrElse: <U = T>(fn: (error: E) => U) => T | U
  expect: (msg: string) => never
}

// Async Result type
export type ResultAsync<T, E> = Promise<Result<T, E>>

// Utility types
export type InferOkType<T> = T extends Result<infer U, any> ? U : never
export type InferErrType<T> = T extends Result<any, infer E> ? E : never

// Combine utility types
export type ExtractOkTypes<T extends readonly Result<any, any>[]> = {
  [K in keyof T]: T[K] extends Result<infer U, any> ? U : never
}

export type ExtractErrTypes<T extends readonly Result<any, any>[]> = {
  [K in keyof T]: T[K] extends Result<any, infer E> ? E : never
}[number]
