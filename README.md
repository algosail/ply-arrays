# @plylang/arrays

Immutable array utilities: safe indexing, slicing, splitting, searching, indexed folds, deduplication, grouping, scans, and unfolds.

- [Array/ST](#plylangarraysarrayst)

### Types

#### `.Uncons ( a. Uncons .head a .tail ( Array a ) ) ;`

Decomposed non-empty array: its first element and the remaining suffix.

#### `.Unsnoc ( a. Unsnoc .init ( Array a ) .last a ) ;`

Decomposed non-empty array: its leading prefix and its last element.

#### `.UnfoldStep ( a s. UnfoldStep .value a .next s ) ;`

A single step emitted by unfold: an output value and the next seed state.

### Instances

- `Setoid a => Setoid ( Uncons a )`
- `Setoid a => Setoid ( Unsnoc a )`
- `Setoid a, Setoid s => Setoid ( UnfoldStep a s )`

### Words

#### `.isEmpty ( ( Array a ) -- Bool ) ::`

True when the array contains no elements.

```ply
<> isEmpty       ' => true
< 1 2 > isEmpty  ' => false
```

#### `.index ( ( Array a ) Num -- ( Maybe a ) ) ::`

Safe element lookup at a zero-based index.

```ply
< 10 20 30 > 1 index  ' => 20 Just
< 10 20 30 > 5 index  ' => Nothing
```

#### `.head ( ( Array a ) -- ( Maybe a ) ) ::`

First element of the array, or Nothing when empty.

```ply
< 10 20 > head  ' => 10 Just
<> head         ' => Nothing
```

#### `.last ( ( Array a ) -- ( Maybe a ) ) ::`

Last element of the array, or Nothing when empty.

```ply
< 10 20 > last  ' => 20 Just
<> last         ' => Nothing
```

#### `.slice ( ( Array a ) Num Num -- ( Array a ) ) ::`

Sub-array from start (inclusive) to end (exclusive).

```ply
< 1 2 3 4 > 1 3 slice  ' => < 2 3 >
```

#### `.take ( ( Array a ) Num -- ( Array a ) ) ::`

Keeps the first n elements.

```ply
< 1 2 3 4 > 2 take  ' => < 1 2 >
```

#### `.skip ( ( Array a ) Num -- ( Array a ) ) ::`

Drops the first n elements.

```ply
< 1 2 3 4 > 2 skip  ' => < 3 4 >
```

#### `.tail ( ( Array a ) -- ( Maybe ( Array a ) ) ) ::`

All elements after the first, or Nothing when empty.

```ply
< 1 2 3 > tail  ' => < 2 3 > Just
<> tail         ' => Nothing
```

#### `.init ( ( Array a ) -- ( Maybe ( Array a ) ) ) ::`

All elements except the last, or Nothing when empty.

```ply
< 1 2 3 > init  ' => < 1 2 > Just
<> init         ' => Nothing
```

#### `.uncons ( ( Array a ) -- ( Maybe ( Uncons a ) ) ) ::`

Splits a non-empty array into its head and tail, or Nothing when empty.

```ply
< 1 2 3 > uncons  ' => 1 < 2 3 > Uncons Just
<> uncons         ' => Nothing
```

#### `.unsnoc ( ( Array a ) -- ( Maybe ( Unsnoc a ) ) ) ::`

Splits a non-empty array into its init and last element, or Nothing when empty.

```ply
< 1 2 3 > unsnoc  ' => < 1 2 > 3 Unsnoc Just
<> unsnoc         ' => Nothing
```

#### `.takeEnd ( ( Array a ) Num -- ( Array a ) ) ::`

Keeps the last n elements, or an empty array when n <= 0.

```ply
< 1 2 3 4 > 2 takeEnd  ' => < 3 4 >
```

#### `.skipEnd ( ( Array a ) Num -- ( Array a ) ) ::`

Drops the last n elements, or returns an empty array when n >= size.

```ply
< 1 2 3 4 > 2 skipEnd  ' => < 1 2 >
```

#### `.splitAt ( ( Array a ) Num -- ( Array a ) ( Array a ) ) ::`

Splits the array into its first n elements (lower) and the remainder (upper).

```ply
< 1 2 3 4 > 2 splitAt  ' => < 1 2 > < 3 4 >
```

#### `.takeWhile ( ( Array a ) ( a -- Bool ) -- ( Array a ) ) ::`

Longest leading prefix whose elements satisfy the predicate.

```ply
< 1 2 5 3 > [ 4 lt ] takeWhile  ' => < 1 2 >
```

#### `.skipWhile ( ( Array a ) ( a -- Bool ) -- ( Array a ) ) ::`

Suffix remaining after dropping the longest leading prefix matching the predicate.

```ply
< 1 2 5 3 > [ 4 lt ] skipWhile  ' => < 5 3 >
```

#### `.span ( ( Array a ) ( a -- Bool ) -- ( Array a ) ( Array a ) ) ::`

Splits the array into the longest prefix matching the predicate (lower) and the rest (upper).

```ply
< 1 2 5 3 > [ 4 lt ] span  ' => < 1 2 > < 5 3 >
```

#### `.updateAt ( ( Array a ) Num a -- ( Array a ) ) ::`

Returns a new array with element i replaced, or unchanged if out of bounds.

```ply
< 1 2 3 > 1 9 updateAt  ' => < 1 9 3 >
```

#### `.insertAt ( ( Array a ) Num a -- ( Array a ) ) ::`

Inserts an element at index i (clamped to bounds), shifting later elements right.

```ply
< 1 2 3 > 1 9 insertAt  ' => < 1 9 2 3 >
```

#### `.deleteAt ( ( Array a ) Num -- ( Array a ) ) ::`

Deletes the element at index i, or returns unchanged if out of bounds.

```ply
< 1 2 3 > 1 deleteAt  ' => < 1 3 >
```

#### `.modifyAt ( ( Array a ) Num ( a -- a ) -- ( Array a ) ) ::`

Applies a quotation to element i when in bounds.

```ply
< 1 2 3 > 1 [ inc ] modifyAt  ' => < 1 3 3 >
< 1 2 3 > 9 [ inc ] modifyAt  ' => < 1 2 3 >
```

#### `.delete ( Setoid a => ( Array a ) a -- ( Array a ) ) ::`

Deletes the first element equal to the target, or returns the array unchanged.

```ply
< 1 2 3 2 > 2 delete  ' => < 1 3 2 >
< 1 2 3 > 9 delete    ' => < 1 2 3 >
```

#### `.mapMaybe ( ( Array a ) ( a -- ( Maybe b ) ) -- ( Array b ) ) ::`

Maps each element to Maybe and keeps every Just value in order.

```ply
< 1 2 3 > [ dup 2 equal [ drop Nothing ] [ dup add Just ] if ] mapMaybe  ' => < 2 6 >
```

#### `.foldWithIndex ( ( Array a ) b ( b Num a -- b ) -- b ) ::`

Folds left to right, passing each element together with its zero-based index.

```ply
< 10 20 30 > <> [ [ snoc ] dip snoc ] foldWithIndex  ' => < 0 10 1 20 2 30 >
```

#### `.mapWithIndex ( ( Array a ) ( Num a -- b ) -- ( Array b ) ) ::`

Maps each element together with its zero-based index.

```ply
< 10 20 30 > [ add ] mapWithIndex  ' => < 10 21 32 >
```

#### `.filterWithIndex ( ( Array a ) ( Num a -- Bool ) -- ( Array a ) ) ::`

Keeps elements whose zero-based index and value satisfy the predicate.

```ply
< "a" "b" "c" "d" > [ drop 2 lt ] filterWithIndex  ' => < "a" "b" >
< 10 1 20 3 > [ equal ] filterWithIndex            ' => < 1 3 >
```

#### `.find ( ( Array a ) ( a -- Bool ) -- ( Maybe a ) ) ::`

First element matching the predicate, or Nothing.

```ply
< 1 2 3 4 > [ 3 equal ] find  ' => 3 Just
< 1 2 3 4 > [ 9 equal ] find  ' => Nothing
```

#### `.findIndex ( ( Array a ) ( a -- Bool ) -- ( Maybe Num ) ) ::`

First index whose element matches the predicate, or Nothing.

```ply
< 10 20 30 > [ 30 equal ] findIndex  ' => 2 Just
< 10 20 30 > [ 99 equal ] findIndex  ' => Nothing
```

#### `.findLast ( ( Array a ) ( a -- Bool ) -- ( Maybe a ) ) ::`

Last element matching the predicate, or Nothing.

```ply
< 1 4 3 6 5 > [ 2 gt ] findLast  ' => 5 Just
< 1 2 3 > [ 9 gt ] findLast      ' => Nothing
```

#### `.findLastIndex ( ( Array a ) ( a -- Bool ) -- ( Maybe Num ) ) ::`

Last index whose element matches the predicate, or Nothing.

```ply
< 10 20 30 20 > [ 20 equal ] findLastIndex  ' => 3 Just
< 10 20 30 > [ 99 equal ] findLastIndex     ' => Nothing
```

#### `.elemIndex ( Setoid a => ( Array a ) a -- ( Maybe Num ) ) ::`

First index of an element equal to the target, or Nothing.

```ply
< 10 20 30 20 > 20 elemIndex  ' => 1 Just
< 10 20 30 > 99 elemIndex     ' => Nothing
```

#### `.elemLastIndex ( Setoid a => ( Array a ) a -- ( Maybe Num ) ) ::`

Last index of an element equal to the target, or Nothing.

```ply
< 10 20 30 20 > 20 elemLastIndex  ' => 3 Just
< 10 20 30 > 99 elemLastIndex     ' => Nothing
```

#### `.nubOn ( Setoid b => ( Array a ) ( a -- b ) -- ( Array a ) ) ::`

Removes duplicate elements by key, keeping the first occurrence of each key.

```ply
< < 1 > < 2 3 > < 4 > < 5 6 > < 7 8 9 > > [ size ] nubOn  ' => < < 1 > < 2 3 > < 7 8 9 > >
```

#### `.nub ( Setoid a => ( Array a ) -- ( Array a ) ) ::`

Removes duplicate elements, keeping the first occurrence of each.

```ply
< 1 2 1 3 2 4 > nub  ' => < 1 2 3 4 >
```

#### `.groupOn ( Setoid b => ( Array a ) ( a -- b ) -- ( Array ( Array a ) ) ) ::`

Groups consecutive elements with equal keys into sub-arrays.

```ply
< < 1 > < 2 > < 3 4 > < 5 6 > < 7 > > [ size ] groupOn  ' => < < < 1 > < 2 > > < < 3 4 > < 5 6 > > < < 7 > > >
```

#### `.group ( Setoid a => ( Array a ) -- ( Array ( Array a ) ) ) ::`

Groups consecutive equal elements into sub-arrays.

```ply
< 1 1 2 3 3 3 1 > group  ' => < < 1 1 > < 2 > < 3 3 3 > < 1 > >
```

#### `.intersperse ( ( Array a ) a -- ( Array a ) ) ::`

Inserts a separator between every pair of adjacent elements.

```ply
< 1 2 3 > 0 intersperse  ' => < 1 0 2 0 3 >
< 1 > 0 intersperse      ' => < 1 >
```

#### `.chunksOf ( ( Array a ) Num -- ( Array ( Array a ) ) ) ::`

Splits the array into consecutive chunks of size n, or empty when n <= 0.

```ply
< 1 2 3 4 5 > 2 chunksOf  ' => < < 1 2 > < 3 4 > < 5 > >
```

#### `.zipWith ( ( Array a ) ( Array b ) ( a b -- c ) -- ( Array c ) ) ::`

Combines two arrays element-by-element up to the shorter length.

```ply
< 1 2 3 > < 10 20 > [ add ] zipWith  ' => < 11 22 >
```

#### `.mapAccumL ( ( Array a ) s ( s a -- s b ) -- s ( Array b ) ) ::`

Maps over an array while threading an accumulator state from left to right.

```ply
< 1 2 3 > 0 [ add dup ] mapAccumL  ' => 6 < 1 3 6 >
```

#### `.scanl ( ( Array a ) b ( b a -- b ) -- ( Array b ) ) ::`

Running left-to-right prefix reductions, producing one output per input element.

```ply
< 1 2 3 > 0 [ add ] scanl  ' => < 1 3 6 >
```

#### `.unfold ( s ( s -- ( Maybe ( UnfoldStep a s ) ) ) -- ( Array a ) ) ::`

Builds an array by repeatedly stepping a seed until the quotation returns Nothing.

```ply
3 [ dup 0 gt [ dup 1 sub UnfoldStep Just ] [ drop Nothing ] if ] unfold  ' => < 3 2 1 >
```

#### `.minimum ( Ord a => ( Array a ) -- ( Maybe a ) ) ::`

Smallest element in the array, or Nothing when empty.

```ply
< 3 1 4 1 5 > minimum  ' => 1 Just
```

#### `.maximum ( Ord a => ( Array a ) -- ( Maybe a ) ) ::`

Largest element in the array, or Nothing when empty.

```ply
< 3 1 4 1 5 > maximum  ' => 5 Just
```

#### `.range ( Num Num -- ( Array Num ) ) ::`

Inclusive integer range from start to end.

```ply
1 3 range  ' => < 1 2 3 >
3 1 range  ' => < 3 2 1 >
```

#### `.replicate ( Num a -- ( Array a ) ) ::`

Array containing count copies of a value.

```ply
3 "x" replicate  ' => < "x" "x" "x" >
```

#### `.snoc ( ( Array a ) a -- ( Array a ) ) ::`

Appends a single element to the end of an array.

```ply
< 1 2 > 3 snoc  ' => < 1 2 3 >
```

---

## @plylang/arrays/Array/ST

Mutable builder arrays (STArray) for linear-time array construction before freezing to immutable Array.

### Types

#### `.STArray ( a. ) *`

A mutable local array builder, analogous to PureScript Data.Array.ST.

### Words

#### `.new ( -- ( STArray a ) ) ::`

Creates an empty mutable array buffer.

```ply
new freeze  ' => <>
```

#### `.push ( ( STArray a ) a -- ( STArray a ) ) ::`

Pushes one element onto the buffer in O(1) amortized time.

```ply
new 1 push 2 push 3 push freeze  ' => < 1 2 3 >
```

#### `.pushAll ( ( STArray a ) ( Array a ) -- ( STArray a ) ) ::`

Pushes every element of an immutable array onto the buffer.

```ply
new < 1 2 3 > pushAll freeze  ' => < 1 2 3 >
```

#### `.appendST ( ( STArray a ) ( STArray a ) -- ( STArray a ) ) ::`

Appends every element of the upper buffer onto the lower buffer.

```ply
new 1 push 2 push new 3 push 4 push appendST freeze  ' => < 1 2 3 4 >
```

#### `.freeze ( ( STArray a ) -- ( Array a ) ) ::`

Copies the buffer into an immutable array.

```ply
new 1 push 2 push freeze  ' => < 1 2 >
```

#### `.unsafeFreeze ( ( STArray a ) -- ( Array a ) ) ::`

Freezes the buffer into an immutable array without copying (caller must not mutate it further).

```ply
new 1 push 2 push 3 push unsafeFreeze  ' => < 1 2 3 >
```

