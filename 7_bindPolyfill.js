

Function.prototype.myBind = function (thisArg, ...args) {
  const func = this;                          // the original function, e.g. Parcel

  function bound(...callArgs) {
    const useThis = new.target ? this : thisArg;   // called with new? new wins
    return func.apply(useThis, [...args, ...callArgs]);
  }

  bound.prototype = Object.create(func.prototype); // objects from new bound(...) can reach Parcel.prototype
  return bound;
};



Function.prototype.myNew = function(F, ...args){
    let obj = {}
    obj.prototype = F.prototype
    reutrn
}

//how to get the reference of original inside func we are returning

const api = {
  base: "/search",
  fetch(query, state) {
    return `${this.base}?q=${query}&state=${state}`;
  },
};

const loose = api.fetch;
console.log(loose("bos", "MA"));                  // "undefined?q=bos&state=MA"  (this is lost)

const bound = api.fetch.myBind(api);
console.log(bound("bos", "MA"));                  // "/search?q=bos&state=MA"

const searchMA = api.fetch.myBind(api, "worcester");
console.log(searchMA("MA"));                      // "/search?q=worcester&state=MA"