let input = document.getElementById("inputstring")
let go = document.querySelector("#do")
let leng = document.querySelector("#len")
let lr = document.querySelector("#lower")
let tw = document.querySelector("#words")
let upr = document.querySelector("#upper")
let mdlChar = document.querySelector("#middle")
let Vowel = document.querySelector("#vowel")
let conson = document.querySelector("#consonant")
let Camel = document.querySelector("#camel")

go.addEventListener("click",()=>{
    leng.innerHTML = `Length is : ${input.value.length}`;
    lr.innerHTML = "Lower case: "+input.value.toLowerCase();
    upr.innerHTML = `Upper case : ${input.value.toUpperCase()}`;
 
})

go.addEventListener("click",()=>{
     let letters = inputstring.value;
     let vow = 0;
     let cons = 0;
     let i;
     for(i=0;i<letters.length;i++)
         {
                 if(letters[i]=='a'|| letters[i]=='e' || letters[i]=='i' || letters[i]=='o' || letters[i]=='u' || 
                 letters[i]=='A'|| letters[i]=='E' || letters[i]=='I' || letters[i]=='O' || letters[i]=='U' )
                     {
                         vow++
                     }
                 else
                    {
                        cons++;
                     }
         }
        Vowel.innerHTML = "vowel Count:"+vow;
        conson.innerHTML="consonent Count:" +cons;
         })

        go.addEventListener('click', () => {
        let middlechar = input.value.length;
        if (middlechar % 2 == 0) {
            mdlChar.innerHTML = "Middle Char: " + input.value.slice((middlechar / 2) - 1, (middlechar / 2) + 1);
        } 
        else {
            mdlChar.innerHTML = "Middle Char: " + input.value.charAt(Math.floor(middlechar / 2));

            }
        });

        const camelElement = document.getElementById("camel");
        camelElement.addEventListener("click", function()
        {
             camelElement.textContent = "camelCase: You clicked me!";
        });


        go.addEventListener('click', () => {
         let camel = input.value.trim()
         let camelcase = camel.split(" ")
         for(let i=0;i<camelcase.length;i++)
             {
                camelcase[i]= camelcase[i].charAt(0).toUpperCase()+camelcase[i].slice(1).toLowerCase()
             }
         let result = camelcase.join('');
         result = result.charAt(0).toLowerCase()+result.slice(1)
         Camel.innerHTML ="camelcase:"+result
        
        });


        go.addEventListener('click',() => {
        let aa = input.value.trim()
        const word = aa.trim().split(/\s+/).filter(Boolean);
        tw.innerHTML = "Total words: "+ word.length

        });

