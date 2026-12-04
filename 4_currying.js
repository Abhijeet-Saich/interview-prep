

// function sum(a) {
//     let ctx
//     if(this.total == undefined) ctx = { total : 0 }
//     else ctx = this

//     if(a == undefined) return ctx.total
//     else {
//         ctx.total += a 
//         return sum.bind(ctx)
//     }
// }

function sum(a = 0){
    return function(k){
        if(k !== undefined){
            return sum(a + k)
        }else{
            return a
        }
    }
}

console.log(sum(1)(2)(3)())       // 6
console.log(sum(10)(20)());        // 30
console.log(sum(5)());             // 5


const baseA = sum(100);
const baseB = sum(100);
console.log(baseA(20)());           // 120
console.log(baseA(40)());           // 120

console.log(baseB(50)());   
