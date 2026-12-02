class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let obj = {};
        let bSort = Array.from({length: nums.length + 1}, ()=> []);
        for(let i of nums){
            obj[i] = (obj[i] || 0) + 1;
        }

        for(let el in obj){
            // bSort[obj[el]] = bSort[obj[el].length > 0 ? ]  ;
            // bSort[obj[el]].length > 0 ? bSort[obj[el]] = 
            if(bSort[obj[el]].length > 0){
                bSort[obj[el]].push(el);
            }
            else{
                bSort[obj[el]].push(el);
            }
        }
        
        bSort.reverse()
        let ans = [];
        for(let el of bSort){
            for(let n of el){
                ans.push(n);
                if(ans.length == k){
                    return ans;
                }
            }
        }
    }
}
