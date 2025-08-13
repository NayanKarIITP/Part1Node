//modules protect their variables and fucntions from leaking outvar x="Hello world";
var x = "Hello world";

function calculateSum(a,b){ 
    const sum=a+b;
    console.log(sum);
}
calculateSum(10,20);
calculateSum(30,40);

module.exports={calculateSum,x};