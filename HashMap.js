export class HashMap{
    loadFactor = 0.75;
    capacity = 16;

    constructor(){
        this.map = new Array(this.capacity);
    }

    hash(key){
        let hashCode = 0;
    
        const primeNumber = 31;
        for(let i = 0; i < key.length; i++){
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
    
        return hashCode;
    }
    
    set(key, value){
        const hashCode = this.hash(key);

        if (this.length() == (Math.floor(this.capacity * this.loadFactor))){
            this.grow();
        }
        if (this.map[hashCode] == undefined || this.map[hashCode] == null){
            this.map[hashCode] = new LinkedList(key, value);
        }
        else{
            this.map[hashCode].insert(key, value);
        }
    }

    grow(){
        this.capacity *= 2;
        let oldMap = [...this.map];
        this.map = new Array(this.capacity);
        for (let i = 0; i < oldMap.length; i++){
            if (oldMap[i] != undefined && oldMap[i] != null){
                let tmp = oldMap[i].head;
                this.set(tmp.key, tmp.value);
                while(tmp.nextNode != null){
                    tmp = tmp.nextNode;
                    this.set(tmp.key, tmp.value);
                }
            }
        }
    }

    get(key){
        const hashCode = this.hash(key);

        return this.map[hashCode].get(key);
    }

    has(key){
        const hashCode = this.hash(key);
        if (this.map[hashCode] == undefined || this.map[hashCode] == null)
            return false;

        if (this.map[hashCode].key == key) {
            return true;
        }
        else{
            let tmp = this.map[hashCode].head;
            while(tmp.nextNode != null){
                tmp = tmp.nextNode;
                if (tmp.key == key)
                    return true;
            }
        }

        return false;
    }

    remove(key){
        const hashCode = this.hash(key);

        if (this.map[hashCode].key == key){
            this.map[hashCode] = this.map[hashCode].nextNode;
            return true;
        }

        return this.map[hashCode].remove(key);
    }

    length(){
        let length = 0;

        for (let i = 0; i < this.capacity; i++){
            if (this.map[i] != undefined && this.map[i] != null){
                let tmp = this.map[i].head;
                length++;
                while(tmp.nextNode != null){
                    length++;
                    tmp = tmp.nextNode;
                }
            }
        }
        return length;
    }

    clear(){
        for (let i = 0; i < this.capacity; i++){
            this.map[i] = undefined;
        }
        this.capacity = 16;
    }

    keys(){
        let keys = [];
        for (let i = 0; i < this.capacity; i++){
            if (this.map[i] != undefined && this.map[i] != null){
                let tmp = this.map[i].head;
                keys.push(tmp.key);
                while(tmp.nextNode != null){
                    tmp = tmp.nextNode;
                    keys.push(tmp.key);
                }
            }
        }
        return keys;
    }

    values(){
        let values = [];
        for (let i = 0; i < this.capacity; i++){
            if (this.map[i] != undefined && this.map[i] != null){
                let tmp = this.map[i].head;
                values.push(tmp.value);
                while(tmp.nextNode != null){
                    tmp = tmp.nextNode;
                    values.push(tmp.value);
                }
            }
        }
        return values;
    }

    entries(){
        let entries = [];
        for (let i = 0; i < this.capacity; i++){
            if (this.map[i] != undefined && this.map[i] != null){
                let tmp = this.map[i].head;
                entries.push([tmp.key, tmp.value]);
                while(tmp.nextNode != null){
                    tmp = tmp.nextNode;
                    entries.push([tmp.key, tmp.value]);
                }
            }
        }
        return entries;
    }
}

class LinkedList{
    constructor(key, value){
        this.head = this;
        this.key = key;
        this.value = value;
        this.nextNode = null;
    }

    insert(key, value){
        let tmp = this.head;

        if (tmp.key == key){
            return tmp.value = value;
        }

        while(tmp.nextNode != null){
            tmp = tmp.nextNode;
            if (tmp.key == key){
                return tmp.value = value;
            }
        }
        tmp.nextNode = new LinkedList(key, value);
    }

    get(key){
        let tmp = this.head;
        while(tmp.nextNode != null){
            tmp = tmp.nextNode;
            if (tmp.key == key){
                return tmp.value;
            }
        }
        return null;
    }

    remove(key){
        let tmp = this.head;
        let prev = tmp;
        while(tmp.nextNode != null){
            prev = tmp;
            tmp = tmp.nextNode;
            if (tmp.key == key){
                prev.nextNode = tmp.nextNode;
                return true;
            }
        }
        return false;
    }
}