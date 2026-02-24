function countTarget(array, tar) {
    arrayWithoutTar = array.filter((ele) => ele !== tar);
    return array.length - arrayWithoutTar.length;
}


console.log(countTarget([1,23,7,3,1,9,1], 1));