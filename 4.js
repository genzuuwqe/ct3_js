function reverseIndex(array){
    const reversed = []
    for (let i = array.length - 1;i >= 0; i--){
        reversed.push(array[i])
    }
    console.log(reversed)
}
let array = [1,2,3,4,5]
reverseIndex(array)