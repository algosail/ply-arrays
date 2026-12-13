export function arr_index(xs, i, just, nothing) {
  if (!Number.isInteger(i) || i < 0 || i >= xs.length) return nothing
  return just(xs[i])
}

export function arr_slice(xs, start, end) {
  return xs.slice(start, end)
}

export function arr_update_at(xs, i, value) {
  if (!Number.isInteger(i) || i < 0 || i >= xs.length) return xs
  const out = xs.slice()
  out[i] = value
  return out
}

export function arr_insert_at(xs, i, value) {
  const pos = !Number.isInteger(i) || i < 0 ? 0 : i > xs.length ? xs.length : i
  const out = xs.slice()
  out.splice(pos, 0, value)
  return out
}

export function arr_delete_at(xs, i) {
  if (!Number.isInteger(i) || i < 0 || i >= xs.length) return xs
  const out = xs.slice()
  out.splice(i, 1)
  return out
}

export function arr_find_index(xs, pred, just, nothing) {
  for (let i = 0; i < xs.length; i += 1) {
    if (pred(xs[i])) return just(i)
  }
  return nothing
}

export function arr_find_last_index(xs, pred, just, nothing) {
  for (let i = xs.length - 1; i >= 0; i -= 1) {
    if (pred(xs[i])) return just(i)
  }
  return nothing
}

export function arr_unfold(seed, step) {
  const out = []
  let s = seed
  let alive = true
  const onStep = (value, next) => {
    out.push(value)
    s = next
  }
  const onDone = () => {
    alive = false
  }
  while (alive) {
    step(s, onStep, onDone)
  }
  return out
}

export function arr_zip_with(xs, ys, f) {
  const len = Math.min(xs.length, ys.length)
  const out = new Array(len)
  for (let i = 0; i < len; i += 1) {
    out[i] = f(xs[i], ys[i])
  }
  return out
}

export function arr_range(start, end) {
  const out = []
  if (start <= end) {
    for (let i = start; i <= end; i += 1) out.push(i)
  } else {
    for (let i = start; i >= end; i -= 1) out.push(i)
  }
  return out
}

export function arr_replicate(count, value) {
  if (!Number.isInteger(count) || count <= 0) return []
  const out = new Array(count)
  out.fill(value)
  return out
}
