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

    /*function login(error,msg)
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

    loginHandler("ritesh","12345",login);*/

    /*console.log("one");
    for(i=0;i<10000;i++)
    {
        console.log("i="+i);
    }
    console.log("two");*/

   /* const container=document.getElementById('container');
     const btn=document.getElementById('btn');

   /* const h1= document.createElement('h1');
    console.log(h1);
    h1.innerText='IIT Lal kuan';*/
    //console.log(container);
   
   // console.log(btn);

   /*const loader=document.createElement('h2');
   container.appendChild(loader);
   const h1= document.createElement('h1');
   h1.innerText='Sachin Kumar Chhangani \n B.Tech Student & AspiringSoftware Developer \n';
   const h3= document.createElement('h3');
   h3.innerText='Technical Skills \nLanguages: Java, C++, JavaScript, Python \nWeb: HTML5, CSS3, Node.js \nTools: Git, GitHub, VS Code \nOther: DSA, Competitive Programming';
 
    
    function ping()
    {
        //alert('server king');
      //  container.innerHTML='<h2>Welcome to DOM</h2>'
      try{
       container.innerHTML='<h2>Loading Data....</h2>'
       container.appendChild(h1);
       container.appendChild(h3);
       
      }
      catch(e)
      {
        loader.innerHTML='<h2 style=color:red>Error in loading data</h2>'
      }
      finally{
        loader.innerHTML='';
      }
       


    }
    btn.addEventListener('click',ping);*/

    