//modules protect their variables and fucntions from leaking out
export var x="Hello world";

export function calculateSum(a,b){ 
    const sum=a+b;
    console.log(sum);
}
calculateSum(10,20);
calculateSum(30,40);
