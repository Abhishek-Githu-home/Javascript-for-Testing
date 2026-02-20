//ARRAY

var marks = Array(6)
var marks = new Array(20,48,23,12,45,100)

var marks = [20,48,23,12,45,100]
console.log(marks[2]) // 23
marks[3] = 80
console.log(marks[3]) //80
console.log(marks) //[ 20, 48, 23, 80, 45, 100 ]
console.log(marks.length) // 6

marks.push(66) //push will add new entry at last
console.log(marks)

marks.pop(66) //pop will delete the last value

marks.unshift(13) //unshift will add new entry at first
console.log(marks)

console.log(marks.indexOf(100)) //Returns the index of the first occurrence of a value in an array, or -1 if it is not present.
console.log(marks.includes(120)) // Should return false since 120 is not in Array

submarks = marks.slice(2,5)
console.log(submarks) //The beginning index of the specified portion of the array. If start is undefined, then the slice begins at index 0.

for(let k=0;k<marks.length;k++){
    console.log(marks[k])
}

var sum = 0;
for(let i=0;i<marks.length;i++){
    sum = sum + marks[i]
    console.log(sum)
}

//reduce
let Total = marks.reduce((sum,totalmarks)=>sum+totalmarks, 0)
console.log(Total)

//Create an new array for the score array [12,14,16]
var scores = [12,13,14,16]
let evenscores = []
for(let i=0;i<scores.length;i++){
    if(scores[i] %2 == 0){
        evenscores.push(scores[i])
        //console.log(i)
    }
}
console.log(evenscores)

//filter method Returns the elements of an array that meet the condition specified in a callback function.
let NewScore = scores.filter(updatescore=>updatescore%2 == 0)
console.log(NewScore)

//map function

//Create an new array with even numbers of scores and multiply each value with 3 array [12,14,16]
var MappedArray = NewScore.map(updatescore=>updatescore*3)
let AddedArray = NewScore.map(updatescore=>updatescore+2)

console.log(MappedArray)
console.log(AddedArray)

let totalsum = MappedArray.reduce((sum, val)=> sum + val,0)
console.log(totalsum)

var scores1 = [12,13,14,16]
let Sumvalue = scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=> sum + val,0)
console.log(Sumvalue)

//SORT
var fruits = ["Banana", "Mango", "Orange", "Grapes", "Apple"]
//fruits.sort()
console.log(fruits.reverse())
console.log(fruits.sort())

var scorelist = [14,13,18,10,23]
console.log(scorelist.sort())