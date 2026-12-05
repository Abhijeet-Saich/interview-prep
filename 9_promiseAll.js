

const download = (event, ms, fail=false) => {
    return new Promise((res, rej) => {
        setTimeout(()=> { fail ? rej('Promise Failed') : res(event)}, ms)
    })
}

let parray = ['abc', download('song', 2000), download('sexy', 3000, false), download('HOT', 100)]

function myPromiseAll(arr){

    let count = 0;
    if(!Array.isArray(arr)) return
    if(arr.length === 0) return Promise.resolve([])
    const result = []

    return new Promise((res, rej)=>{
        for(let x=0; x<arr.length; x++){

            if(!Promise.prototype.isPrototypeOf(arr[x])){
                count++
                result[x] = arr[x]
                if(count == arr.length) res(result)
            } 
            else{
                arr[x].then(
                    (value) => {
                        count++
                        result[x] = value
                        if(count == arr.length) res(result)
                    },
                    (error) => { rej(error) }
                )
            }
        }
    })

}

// const capture = myPromiseAll(parray)
const capture = myPromiseAll([])
console.log(capture)
capture.then((val) =>  console.log('Promise has been resolved with value : ', val))