class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hashmaps = {};

        for(let words of strs){
            let count =  Array.from({length: 26}, ()=> 0);
            for(let c of words){
                count[c.charCodeAt(0) - 'a'.charCodeAt(0)] += 1;
            }
                const key = count.join(',');
            
                if(!hashmaps[key]){
                    hashmaps[key] = [];
                }
                hashmaps[key].push(words);
            // hashmaps[key] ?  hashmaps[key].push(words) : [];
            // hashmaps[key] = (hashmaps[key].push(words) || [] );
        }
        return Object.values(hashmaps)
        
    }
}
