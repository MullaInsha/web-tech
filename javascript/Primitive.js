console.log(Boolean(55));
console.log(Boolean("str"));
console.log(Boolean([]));
console.log(Boolean({}));

//falsy values
console.log(Boolean(0));
console.log(Boolean(false));
console.log(Boolean(NaN));
console.log(Boolean(""));
console.log(Boolean(undefined));
console.log(Boolean(null));


let a;
console.log(a);
console.log(typeof a);
let b=null;
console.log(b);
console.log(typeof b);





console.log(Number.MAX_VALUE);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
console.log(999719925474099187878766675);//croosed limited converted to exponential
let m=999719925474099187878766675n;//bigint handle without change
console.log(BigInt(m));
console.log(typeof m);
console.log(m);
console.log(-999719925474099187878766675);

