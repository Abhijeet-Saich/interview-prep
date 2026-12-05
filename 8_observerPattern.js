//changes needs to be done
//emitting for non-existing events


class EventEmitter{

    constructor(){
        this.collection = Object.create(null)  // created object with no prototype
    }

    on(eventName, listener){
        if(this.collection[eventName] === undefined) this.collection[eventName] = []
        let wrapper = {
            listener,
            once : false
        }
        this.collection[eventName].push(wrapper)
    }

    emit(eventName, ...args){
        if(this.collection[eventName] === undefined) return;

        let snapshot = this.collection[eventName]
        this.collection[eventName] = this.collection[eventName].filter(ele => !ele.once)

        for(let wrap of snapshot) wrap.listener(...args)
    }

    once(eventName, listener){
        if(this.collection[eventName] === undefined) this.collection[eventName] = []
        let wrapper = {
            listener,
            once : true
        }
        this.collection[eventName].push(wrapper)
    }

    off(eventName, listener){
        if(this.collection[eventName] === undefined) return 

        let arr = []
        for(let wrap of this.collection[eventName]){
            if(wrap.listener === listener) continue
            else arr.push(wrap)
        }
        this.collection[eventName] = arr
    }
}


const scraper = new EventEmitter();

function updateDashboard(id) { console.log("dashboard: +1 for", id); }
function saveToDb(id, town)  { console.log("saved", id, "from", town); }

scraper.on("recordDownloaded", updateDashboard);
scraper.on("recordDownloaded", saveToDb);

scraper.emit("recordDownloaded", "P1", "Boston");
// dashboard: +1 for P1
// saved P1 from Boston

scraper.off("recordDownloaded", updateDashboard);
scraper.emit("recordDownloaded", "P2", "Worcester");
// saved P2 from Worcester