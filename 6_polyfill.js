

function myMap(callback){
    let arr = []

    for(let i = 0; i < this.length; i++){
        arr.push(callback(this[i], i))
    }
    
    return arr
}

function myReduce(callback, initialValue) {
  let acc;
  let start;

  if (arguments.length >= 2) {        // an initial value was passed (even if it's undefined)
    acc = initialValue;
    start = 0;
  } else {
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[0];                    // the first element itself, not this[0].acres
    start = 1;
  }

  for (let i = start; i < this.length; i++) {
    acc = callback(acc, this[i], i, this);   // accumulator, element, index, array
  }
  return acc;
}

Array.prototype.myMap = myMap
Array.prototype.myReduce = myReduce

const parcels = [
  { id: "P1", acres: 2 },
  { id: "P2", acres: 5 },
  { id: "P3", acres: 1.5 }
];


console.log(parcels.myMap((ele)=> ele.id))
console.log(parcels.myReduce((acc, ele) => acc + ele.acres,100))
// console.log([].myReduce((a, b) => a + b))


