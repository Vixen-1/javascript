class Queue{
    constructor(){
        this.items = [];
    }

    enqueue(a){
        this.items.push(a);
    };

    dequeue(){
       return this.items.shift() // removes and returns the first element of an array.
       // has n time complexity cox of shift() so use optimized method i.e. another queue2.js code for constant time complexity
    }

    isEmpty(){
        return this.items.length === 0;
    }

    size(){
        return this.items.length;
    }

    peak(){
        if (!this.isEmpty()) return this.items[0];
        return null;
    }

    print(){
        console.log(this.items.toString());
    }
}

const q = new Queue();

console.log(q.isEmpty());
q.enqueue(19);
q.enqueue(39);
q.enqueue(200);
q.print();
console.log(q.peak());
q.dequeue();
console.log("after dequeing", q.peak());
console.log(q.isEmpty());