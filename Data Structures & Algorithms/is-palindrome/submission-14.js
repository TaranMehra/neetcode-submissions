// using the pointers

 function checkChar(pointer, pures, operation){
    if(pures[pointer] == undefined){
        return true;
    }
    let asciCode = pures[pointer].charCodeAt(0);
    switch(true){
        case  asciCode >= '0'.charCodeAt(0)  &&  asciCode <= '9'.charCodeAt(0) :
            return pointer;
        case asciCode >= 'A'.charCodeAt(0) &&  asciCode <= 'Z'.charCodeAt(0) :
            return pointer;
        case asciCode >= 'a'.charCodeAt(0) && asciCode <= 'z'.charCodeAt(0) :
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
        if(pures.length  < 2) return true;
        do{
             leftPointer =  checkChar(leftPointer , pures, 'inc' );
             rightPointer =  checkChar(rightPointer, pures, 'dec');
            
            if(pures[leftPointer] && pures[rightPointer]){
                if(pures[leftPointer].toLowerCase() === pures[rightPointer].toLowerCase()){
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
