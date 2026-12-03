

//create a fn which wraps given 'fn'
function throttle(fn, delay){

    let time = 0    //stores time of latest execution
    let args, ctx

    return function xy(...params){
        let now = Date.now()
        if(time == 0 || now - time > delay){
            time = now
            setTimeout(()=>{
                time = 0
                if(args){
                    let x = args
                    args = null
                    xy(...x)
                }
            }, delay)
            fn(...params)
        }else{
            args = params
        }
    }

}


function logger(val){
    console.log(`logged : ${val}`)
}


let f1 = throttle(logger, 2000)


//start execution
setTimeout(() => f1('maa ka bharosa'), 2100)
f1('a')
f1('b')


//features left ---> if multiple tries were done, one time more execution


