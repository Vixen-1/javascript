class Queue{
    constructor(){
        this.items = {};
        this.rear = 0; // end of queue 
        this.front = 0;
    }

    enqueue(e){
        this.items[this.rear] = e; // new items are inserted from the end
        this.rear++;
    }

    dequeue(){
        const element = this.items[this.front];
        delete this.items[this.front];
        this.front++;
        return element;
    }
    
    isEmpty(){
        return this.rear - this.front === 0;
   }
   peak(){
    return this.items[this.front];
   }

   size(){
    return this.rear - this.front;
   }

   print(){
    console.log(this.items);
   }
}

const q = new Queue();

console.log(q.isEmpty());
q.dequeue();
q.enqueue(19);
q.enqueue(39);
q.enqueue(200);
q.print();
console.log(q.peak());
q.dequeue();
console.log("after dequeing", q.peak());
q.print()
console.log(q.isEmpty());
console.log(q.size())