// function checkChar(c){

//         return (
//             // (c >= 'A' && c <='Z')   || 
//             // (c >= 'a' && c <= 'z')  || 
//             // (c >= '0' && c <= '9')
//             ('a'.charCodeAt(0) <= c.charCodeAt(0) && 'z'.charCodeAt(0) >= c.charCodeAt(0)) ||
//             ('A'.charCodeAt(0) <= c.charCodeAt(0) && 'Z'.charCodeAt(0) >= c.charCodeAt(0)) ||
//             ('1'.charCodeAt(0) <= c.charCodeAt(0) && '9'.charCodeAt(0) >= c.charCodeAt(0))
//         )
    
//     }

class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    
    isPalindrome(s) {
        let l =0, r = s.length - 1;

        while(l < r){
            while(l < r && !this.checkChar(s[l])){
                    l++;
            }
            while(r > l && !this.checkChar(s[r])){
                r--;
            }
            
            if(s[l].toLowerCase() !== s[r].toLowerCase()){
                return false;
            }
            l++;
            r--;
        }
        return true;
    }

    checkChar(c){

        return (
            (c >= 'A' && c <='Z')   || 
            (c >= 'a' && c <= 'z')  || 
            (c >= '0' && c <= '9')
        //     ('a'.charCodeAt(0) <= c.charCodeAt(0) && 'z'.charCodeAt(0) >= c.charCodeAt(0)) ||
        //     ('A'.charCodeAt(0) <= c.charCodeAt(0) && 'Z'.charCodeAt(0) >= c.charCodeAt(0)) ||
        //     ('1'.charCodeAt(0) <= c.charCodeAt(0) && '9'.charCodeAt(0) >= c.charCodeAt(0))
        )
    
    }
}
