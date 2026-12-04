class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let Obj = [];
        for(let words of strs){
            let sortedWord = words.split('').sort().join("");

            if(Obj[sortedWord]){
                Obj[sortedWord].push(words);
            }            
            else{
                Obj[sortedWord] = [words];
            }
        }
            return Object.values(Obj);
    }
}
