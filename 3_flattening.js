

function flatten(arr, depth = Infinity) {
    let ans = []

    function recurse(arr, depth){
        for(let x of arr){
            if(Array.isArray(x) && depth > 0) recurse(x, depth-1)
            else ans.push(x)
        }
    }

    recurse(arr, depth)

    return ans
}

const parcels = ["P1", ["P2", "P3", ["P4", ["P5"]]], "P6", []]

console.log(flatten(parcels))