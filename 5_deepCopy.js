
const record = {
  parcelId: "P1",
  address: { town: "Boston", zip: "02108" },
  owners: [{ name: "Asha" }, { name: "Ben" }],
  tempu : [{ id: 1 }, [2, 3]],
  recorded: null,
};

record.replication = record

const record2 = [{ id: 1 }, [2, 3]]



function isObject(obj){
    return typeof obj === 'object' && obj !== null && !Array.isArray(obj)
}

function deepCopy(ref, seen = new Map()){
    let cpy
    
    if(Array.isArray(ref)) cpy = []
    else if(isObject(ref)) cpy = {}
    else return ref
    if(seen.get(ref)) return seen.get(ref)

    seen.set(ref, cpy) //adding object to set

    for(let x of Object.keys(ref)){
        cpy[x] = deepCopy(ref[x], seen) 
    }

    return cpy
}

console.log(deepCopy(record))
console.log(deepCopy(record2))

// how to handle case of self referencing

