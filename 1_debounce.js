

function logger(){
    console.log("Karta print, bcmck!!")
}



function debounce(fn, delay){
    let timer

    return function(k){
        clearTimeout(timer)
        timer = setTimeout(x => fn(x), delay, k)
    }

}

const search = debounce((query) => console.log("API call:", query), 3000);

search("b");
search("bo");
search("bos");



function factory(k){
    return function(x){
        return k * x
    }
}

let into2 = factory(2)
console.log(into2(5))


