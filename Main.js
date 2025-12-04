function arrayOperation(arr){
    let ops = 0;
    let n = arr.length;

   function hasPositive(arr){
    for(let i=0 ; i<arr.length ; i++){
        if(arr[i] > 0) return true;
    }
    return false;
   } 

    while(hasPositive(arr)){
        for(let i=0 ; i<arr.length ; i++){
            if(i === n - 1 || arr[i] > arr[i+1]){
                arr[i] = Math.max(0, arr[i] - 1)
            }
        }
        ops++;
    }
    return ops;
}

let arr = [2,1];
console.log(arrayOperation(arr));