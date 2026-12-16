// using the pointers

 function checkChar(pointer, pures, operation){
    // if(pointer > pures.length)  return true;
    console.log("current", pointer, pures[pointer], operation)
    // console.log("length........",pures.length, pures);
    // if(pures.length === 0) return ;
    if(pures[pointer] == undefined){
        console.log("wwwwwwwwwwwwwwooooooooooorrrrrrrrrrrkkkkkkkkkkkiiiiiiiiinnnnnnnggggggg");
        return true;
    }
    let asciCode = pures[pointer].charCodeAt(0);
    // console.log("charcode : ", asciCode)
    switch(true){
        case  asciCode >= '0'.charCodeAt(0)  &&  asciCode <= '9'.charCodeAt(0) :
            return pointer;
        case asciCode >= 'A'.charCodeAt(0) &&  asciCode <= 'Z'.charCodeAt(0) :
            return pointer;
        case asciCode >= 'a'.charCodeAt(0) && asciCode <= 'z'.charCodeAt(0) :
            // console.log("returning ", pures[pointer])
            return pointer;
        default :
            if(pures.length > pointer){

                if(operation === 'inc'){
                    pointer = pointer +1;

                }
                else{
                    pointer = pointer - 1;
                }

                return checkChar(pointer,pures,operation)
            }
            else{
                console.log("pooooooooointer",    pointer)
                return true;
            }
            
     }
    };
class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
     isPalindrome(s) {
        let pures = s.replaceAll(' ', '');
        let leftPointer = 0, rightPointer = pures.length - 1 ;
        console.log(leftPointer, pures[leftPointer], rightPointer, pures[rightPointer])
        if(pures.length  < 2) return true;
        do{
            console.log(`leftPointer: ${leftPointer} : ${pures[leftPointer]}, rightPointer:${rightPointer} : ${pures[rightPointer]}`)
             leftPointer =  checkChar(leftPointer , pures, 'inc' );
             rightPointer =  checkChar(rightPointer, pures, 'dec');
            console.log("rightGo", rightPointer)
            
            if(pures[leftPointer] && pures[rightPointer]){
                if(pures[leftPointer].toLowerCase() === pures[rightPointer].toLowerCase()){
                    console.log("condition true" , pures[leftPointer].toLowerCase() === pures[rightPointer].toLowerCase() )
                    leftPointer++;
                    rightPointer--;
                    continue;
                    // break;
                }
                else{
                    return false
                }
            }
            
        }while(( leftPointer !== rightPointer && pures.length  > (leftPointer + rightPointer)) && leftPointer < rightPointer)
        return true;
    }
}
