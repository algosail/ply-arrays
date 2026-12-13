export function st_new() {
  return []
}

export function st_push(buf, value) {
  buf.push(value)
  return buf
}

export function st_push_all(buf, xs) {
  for (let i = 0; i < xs.length; i += 1) {
    buf.push(xs[i])
  }
  return buf
}

export function st_append(left, right) {
  for (let i = 0; i < right.length; i += 1) {
    left.push(right[i])
  }
  return left
}

export function st_freeze(buf) {
  return buf.slice()
}

export function st_unsafe_freeze(buf) {
  return buf
}
