function flattenObj(obj, parentKey='', res={}){
    for(let key in obj){
        let newKey = parentKey ? `${parentKey}.${key}` : key;
        if(typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])){
            flattenObj(obj[key], newKey, res);
        }else{
            res[newKey] = obj[key];
        }
    }
    return res;
}

let obj = {
  name: "Ayushi",
  address: {
    city: "Hyderabad",
    pincode: 500081,
    details: {
      landmark: "Tech Park",
    }
  }
};
console.log(flattenObj(obj));