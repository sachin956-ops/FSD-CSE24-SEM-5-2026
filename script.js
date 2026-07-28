/*function sum(a,b){
    let c=Math.sqrt(a);
    let d=Math.sqrt(b);
    return c+d;
}
const arg1 = Number(process.argv[2]);
const arg2 = Number(process.argv[3]);
const result = sum(arg1, arg2);
    console.log(`Sum of square roots: ${result}`);*/

    //IIFE--Imediate invoke function as an expression

    /*(()=>{
        console.log("hey")
    })();
    
    let a=23;
    console.log(typeof(a));
    if(a<30)
    {
       let a=40;
        console.log("value of inside block"+a);
    }
    console.log("value of outside block"+a);*/


    // callback

  /*  function sum(a,b)
    {
       return a+b;
    }

    function msgwithsum(clbk,msg)
    {
        const result=clbk(40,50)
        console.log("hii "+msg+" your result is="+result)
    }
    msgwithsum(sum,"Sachin");*/

    function login(error,msg)
    {
        if(error)
        {
            console.log("ERROR IS :"+error)
        }
        else
        {
            console.log(msg)
        }
    }

    function loginHandler(username,password,clbk)
    {
        if(username=="sachin" && password=="12345")
        {
            useCallback(null,"Login success")
        }
        else
        {
            clbk("Usename or password is incorrect",null)
        }
    }

    loginHandler("ritesh","12345",login);