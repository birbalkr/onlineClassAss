
// inference
let a
a = 5
// annotation
let b: number

// ************* array **************
let item: string[] | number[]

item = ["apple", "two"]
item = [1, 2, 3]
// not correct
// item= ["apple",1,2]

// for this  ["apple",1,2]

let item1: Array<string | number>
item1 = ["apple", 1, 2]


