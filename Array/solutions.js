{
    // T-001: Create an array of 5 elements using the Array Constructor.
    const arr = new Array(1,2,3,4,5);
    console.log(`S-001: An array of 5 elements are ${arr}`)
}
{
    // T-002: Create an array of 3 empty slots.
    const arr = new Array(3);
    console.log(`S-002: An array of 3 empty slots are ${arr},and the length is ${arr.length}`)
}
{
    // T-003: Create an array of 6 elements using the Array literals and access 
    // the fourth element in the array using its length property.
    const arr = [1,2,3,4,5,6]
    const fourthElement = arr.length - 2;
    console.log(`S-003: Array 4th element is ${fourthElement}`)
}
{
    // T-004: Use the for loop on the above array to print elements in the odd index.
    const arr = [0,1,2,3,4,5,6,7,8,9]
    console.log(`S-004: print elements in the odd index`)
    for(let i=0; i<=arr.length; i++){
        if(i%2 !== 0){
            console.log(`odd index ${i} and its value is ${arr[i]}`)
        }
    }
}
{
    // T-005: Add one element at the front and the end of an array.
    const fruits = ['Banana','Coconut','Dates'];
    fruits.unshift('Apple');
    fruits.push('Emu Apple');
    console.log(`S-005: Add one element at the front is ${fruits[0]} and ${fruits[fruits.length-1]} the end of an array. Now full array is ${fruits}`)
}
{
    // T-006: Remove an element from the front and the end of an array.
    const fruits = ['Banana','Coconut','Dates'];
    const removeFront = fruits.shift();
    const removeEnd = fruits.pop();
    console.log(`S-006: Remove an element from the front, ${removeFront} and ${removeEnd} the end of an array. Now remaining array is ${fruits}`)
}
{
    // T-007: Create an array containing the name of your favourite foods(10 foods). 
    // Destructure the 6th food element from the array using destructuring.
    const favoriteFoods = [
  'Biriyani',
  'Sushi',
  'Tandoori Chicken',
  'Beef Steak',
  'Shawarma',
  'Ramen',
  'Pizza',
  'Butter Naan',
  'Grilled Salmon',
  'Kacchi'
];
const [,,,,,sixthFood,,,,] = favoriteFoods;
console.log(`S-007: Sixth food is ${sixthFood}`)
}
{
    // T-008: Take out the last 8 food items from the above array using the Array destructuring.
    const favoriteFoods = [
  'Biriyani',
  'Sushi',
  'Tandoori Chicken',
  'Beef Steak',
  'Shawarma',
  'Ramen',
  'Pizza',
  'Butter Naan',
  'Grilled Salmon',
  'Kacchi'
];
const [firstFood,secondFood,...rest] = favoriteFoods;
console.log(`S-008: The last 8 food items are [${rest}]`)
}
{
    // T-009: Clone an Array(Shallow cloning)
    const arr = [1,2,3,4,5];
    const shallowClone = arr.slice();
    console.log(`S-009: Clone an Array = [ ${shallowClone} ]`)
}
{
    // T-010: Empty an array using its length property
    const arr = [1,2,3,4,5,6];
    arr.length = 0;
    console.log(`S-010: Now array length is ${arr.length}`)
}
{
    // T-011: Create an array of 10 elements(number 1 to 10). 
    // Resize the array to length 6 once you find the number 5 in that array. 
    // Hint: Use for-loop.
    const arr = [1,2,3,4,5,6,7,8,9,10];
    for(let i=0; i<=arr.length; i++){
        if(arr[i]===5){
            arr.length = 6;
            console.log(`S-011: Found the number 5 which index is ${i}, now the updated array is [ ${arr} ]`);
        }
    }
}
{
    // T-012: Create an Array of 10 elements. 
    // Use the splice() method to empty the array.
    const arr = [1,2,3,4,5,6,7,8,9,10];
    arr.splice(0,arr.length)
    console.log(`S-012: Use the splice() method the array is now`,arr)
}
{
    // T-013: Create an Array of 10 elements. 
    // You can empty the array in multiple ways: 
    // using the length property, 
    // using the pop() method, 
    // using the shift() method, 
    // setting the array with [], or the splice() method. 
    // Which among these methods are most efficient and why?
    const arr = [0,1,2,3,4,5,6,7,8,9]
    const answer = `
    I think array with [], or the splice() method is most efficient. we use arr.splice(0,arr.length)which is more clear also arr = []
    
    🏆 Most Efficient?
    - Technically: arr.length = 0 is fastest and memory-safe.
    - Semantically Clear: arr = [] is intuitive and clean.
    - Your Pick: splice() is clear but not the most efficient.
    So your reasoning is partially correct—you nailed the clarity aspect, but missed the performance edge of length = 0.
    `
    console.log(`S-013: Most efficient methods ,`,answer)
}
{
    // T-014: What happens when you concatenate two empty arrays?
    const arr1 = [];
    const arr2 = [];
    const answer = `If you concatenate arr1 and arr2, it will return an empty array because both arrays are empty.`;
    const arr = arr1.concat(arr2);
    console.log(`S-014: `,answer);
}
{
    // T-015: How can you check if a value is partially 
    // matching with any of the elements of an Array?
    const answer = `i thing use a for loop and each element then check the if condition with the includes() method`
    const arr = ['tom','jerry','tamim','vondar','rosen'];
    function partiallyMatching(value,alphabate){  
        if(value.includes(alphabate)){
            console.log(`${alphabate} present the element ${value} here.`)
        }
    }
    for(let i=0; i<=arr.length-1; i++){
        partiallyMatching(arr[i],'a')
        // console.log(arr[i])
    }
}
{
    // T-016: What is the difference between the slice() and splice() methods?
    const answer = `slice() method is the copy of any array and the splice() method is take a parameter 1st one the index which i want to start delete or add, then (0 or {1 or any number}) here 0 means no delete 1 means 1 delete if 3 means 3 delete from the starting, also if add some string then the deleting values replace those values `
    const answerCopilot = `The slice() method returns a shallow copy of a portion of an array without modifying the original array. It takes two parameters: start and end index (end is non-inclusive).
        The splice() method modifies the original array by removing or adding elements. It takes at least two parameters: the start index and the number of elements to delete. You can also add new elements at that position, which will replace the deleted ones.`
    const arr = [1,2,3,4]
    const sliceArray = arr.slice() // [1,2,3,4]
    const spliceArray1 = arr.splice(0,1) //[2,3,4]
    const spliceArray2 = arr.splice(0,2,10) //[10,20,3,4]
}