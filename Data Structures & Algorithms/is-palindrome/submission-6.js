// Brute Force -> hit and trail method 

class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let arr = s.split(" ").join("");
        let arr2 = arr.replaceAll("?", "")
        .replaceAll(',', "")
        .replaceAll("'", "")
        .replaceAll('.', "")
        .replaceAll(":", "").
        replaceAll("!", "");
        let arr3 = [...arr2].reverse(arr).join("");

        
        if(arr2.toLowerCase() === arr3.toLowerCase()){
            return true;
        }
        return false;
    }
}
