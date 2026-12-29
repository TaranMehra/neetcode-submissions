class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let left =0, right = numbers.length - 1;
        while(left < right){
            let leftV = numbers[left];
            let rightV = numbers[right];
            // console.log(rightV);
            if((leftV + rightV ) > target)    {
                right --;
            }
            else if((leftV + rightV ) < target)    {
                left ++;
            }
            else{
                left ++;
                right ++;
                return [left, right];
            }
        }

    }
}
