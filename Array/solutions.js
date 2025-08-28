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