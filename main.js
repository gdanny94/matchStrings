function matchStrings(strings, queries){
    //given array of strings
    //return new array with count of matching queries
    //map out new arry with values. 

    let check = queries.map((q) => strings.filter(x => x === q).length)
}