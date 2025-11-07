function diffArray(arrA, arrB) {
    let diff = arrA.filter( element => !arrB.includes(element));
    let diff2 = arrB.filter( element => !arrA.includes(element));
    return diff.concat(diff2);
  }