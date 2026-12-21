
// 2. Add Two Numbers

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {

    let dummy = new ListNode(0);
    let current = dummy;

    let carry = 0;

    while (l1 !== null || l2 !== null || carry > 0) {

        let sum = carry;

        if (l1 !== null) {
            sum += l1.val;
            l1 = l1.next;
        }

        if (l2 !== null) {
            sum += l2.val;
            l2 = l2.next;
        }

        carry = Math.floor(sum / 10);

        let digit = sum % 10;

        current.next = new ListNode(digit);
        current = current.next;
    }

    return dummy.next;
};


// 13. Roman to Integer

var romanToInt = function(s) {
    const romanValues = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    let total = 0;

    for (let i=0; i<s.length; i++){

        let current= romanValues[s[i]];
        let next = romanValues[s[i+1]];

        if (current < next){
            total -= current;
        }else{
            total += current;
        }
    }

    return total;
};

// Project: Split the Bill (Tutorial)

// Split a restaurant bill. All amounts are integer cents.

/** Return the subtotal plus a percent% tip, rounded half up to the cent. */
function applyTip(subtotalCents, percent) {
  // throw new Error("not implemented");
  const tip = Math.round(subtotalCents*percent/100);
  return subtotalCents + tip;
}

/** Split the total into one share per person. */
function splitEvenly(totalCents, people) {
    const base = Math.floor(totalCents / people);
    const remainder = totalCents % people;

    const shares = [];

    for (let i = 0; i < people; i++) {
        if (i < remainder) {
            shares.push(base + 1);
        } else {
            shares.push(base);
        }
    }

    return shares;
}

module.exports = { applyTip, splitEvenly };

// arithmetic-basic-reasoning

// Q1. Can Make Arithmetic Progression From Sequence

var canMakeArithmeticProgression = function(arr) {
    arr.sort((a,b)=> a-b);
    const diff = arr[1]-arr[0];
    for (let i=1;i<arr.length - 1; i++){
        if (arr[i+1]-arr[i] !== diff){
            return false;
        }
    }
    return true;
};

// Q2. Find the Pivot Integer

var pivotInteger = function(n) {

  const total = (n * (n + 1)) / 2;
  
  for (let x = 1; x <= n; x++) {

    const leftSum = (x * (x + 1)) / 2;
    const rightSum = total - (x * (x - 1)) / 2;

    if (leftSum === rightSum) {
      return x;
    }
}
return -1;
};

// Q3. Palindrome Number

var isPalindrome = function(x) {
    if (x<0){
        return false;
    }

    let original = x;
    let reversed = 0;
    
    while (x>0){
        const digit = x%10;
        reversed = reversed*10 + digit;
        x = Math.floor(x/10);
    }
    
    return original === reversed;
};

// 14. Longest Common Prefix

var longestCommonPrefix = function(strs) {

    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, -1);
            if (prefix === "") return "";
        }
    }
    
    return prefix;
};

// 21. Merge Two Sorted Lists


var mergeTwoLists = function(list1, list2) {
    let dummy = new ListNode(0);
    let current = dummy;

    while (list1 !== null && list2 !== null) {
        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }

        current = current.next;
    }

    if (list1 !== null) {
        current.next = list1;
    } else {
        current.next = list2;
    }

    return dummy.next;
};

// 5. Longest Palindromic Substring

var longestPalindrome = function(s) {
    let result = "";

    function expand(left, right) {
        while (
            left >= 0 &&
            right < s.length &&
            s[left] === s[right]
        ) {
            left--;
            right++;
        }

        return s.slice(left + 1, right);
    }

    for (let i = 0; i < s.length; i++) {
        let odd = expand(i, i);
        let even = expand(i, i + 1);

        if (odd.length > result.length) {
            result = odd;
        }

        if (even.length > result.length) {
            result = even;
        }
    }

    return result;
};

// 11. Container with most water

var maxArea = function(height) {
    let left = 0;
    let right = height.length - 1;
    let maxWater = 0;

    while (left < right) {
        let width = right - left;

        let minHeight = Math.min(
            height[left],
            height[right]
        );

        let area = width * minHeight;

        maxWater = Math.max(maxWater, area);

        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxWater;
};


// 8. String to Integer (atoi)

var myAtoi = function(s) {
    let i = 0;
    let sign = 1;
    let result = 0;

    const MIN = -(2 ** 31);
    const MAX = 2 ** 31 - 1;

    while (i < s.length && s[i] === " ") {
        i++;
    }

    if (s[i] === "-") {
        sign = -1;
        i++;
    } else if (s[i] === "+") {
        i++;
    }

    while (i < s.length && s[i] >= "0" && s[i] <= "9") {
        let digit = s[i] - "0";

        if (result > Math.floor(MAX / 10) ||
            (result === Math.floor(MAX / 10) && digit > MAX % 10)) {
            return sign === 1 ? MAX : MIN;
        }

        result = result * 10 + digit;
        i++;
    }

    return result * sign;
};

// 10. Regular Expression Matching

var isMatch = function(s, p) {
    const m = s.length;
    const n = p.length;

    const dp = Array.from(
        { length: m + 1 },
        () => Array(n + 1).fill(false)
    );

    dp[0][0] = true;

    for (let j = 2; j <= n; j++) {
        if (p[j - 1] === "*") {
            dp[0][j] = dp[0][j - 2];
        }
    }

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {

            if (
                p[j - 1] === "." ||
                s[i - 1] === p[j - 1]
            ) {
                dp[i][j] = dp[i - 1][j - 1];
            }

            else if (p[j - 1] === "*") {

                dp[i][j] = dp[i][j - 2];

                const previousChar = p[j - 2];

                if (
                    previousChar === "." ||
                    previousChar === s[i - 1]
                ) {
                    dp[i][j] =
                        dp[i][j] || dp[i - 1][j];
                }
            }
        }
    }

    return dp[m][n];
};

// 12. Integer to Roman

var intToRoman = function(num) {
    const values = [
        1000, 900, 500, 400,
        100, 90, 50, 40,
        10, 9, 5, 4, 1
    ];

    const symbols = [
        "M", "CM", "D", "CD",
        "C", "XC", "L", "XL",
        "X", "IX", "V", "IV", "I"
    ];

    let result = "";

    for (let i = 0; i < values.length; i++) {

        while (num >= values[i]) {
            result += symbols[i];
            num -= values[i];
        }
    }

    return result;
};

// 15. 3Sum

var threeSum = function(nums) {
    nums.sort((a, b) => a - b);

    const result = [];

    for (let i = 0; i < nums.length - 2; i++) {

        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        if (nums[i] > 0) {
            break;
        }

        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {

            const sum = nums[i] + nums[left] + nums[right];

            if (sum < 0) {
                left++;
            } 
            else if (sum > 0) {
                right--;
            } 
            else {
                result.push([nums[i], nums[left], nums[right]]);

                left++;
                right--;

                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }

                while (left < right && nums[right] === nums[right + 1]) {
                    right--;
                }
            }
        }
    }

    return result;
};


// 16. 3Sum Closest

var threeSumClosest = function(nums, target) {
    nums.sort((a, b) => a - b);

    let closestSum = nums[0] + nums[1] + nums[2];

    for (let i = 0; i < nums.length - 2; i++) {

        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {

            let sum = nums[i] + nums[left] + nums[right];

            if (
                Math.abs(sum - target) <
                Math.abs(closestSum - target)
            ) {
                closestSum = sum;
            }

            if (sum === target) {
                return sum;
            }

            if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return closestSum;
};

// 17. Letter Combinations of a Phone Number


var letterCombinations = function(digits) {
    if (digits.length === 0) return [];

    const phone = {
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz"
    };

    const result = [];

    function backtrack(index, current) {
        if (index === digits.length) {
            result.push(current);
            return;
        }

        const letters = phone[digits[index]];

        for (let i = 0; i < letters.length; i++) {
            backtrack(index + 1, current + letters[i]);
        }
    }

    backtrack(0, "");

    return result;
};


// 18. 4Sum


var fourSum = function(nums, target) {
    nums.sort((a, b) => a - b);

    const result = [];
    const n = nums.length;

    for (let i = 0; i < n - 3; i++) {

        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        for (let j = i + 1; j < n - 2; j++) {

            if (j > i + 1 && nums[j] === nums[j - 1]) {
                continue;
            }

            let left = j + 1;
            let right = n - 1;

            while (left < right) {

                const sum =
                    nums[i] + nums[j] +
                    nums[left] + nums[right];

                if (sum < target) {
                    left++;

                } else if (sum > target) {
                    right--;

                } else {
                    result.push([
                        nums[i],
                        nums[j],
                        nums[left],
                        nums[right]
                    ]);

                    left++;
                    right--;

                    while (
                        left < right &&
                        nums[left] === nums[left - 1]
                    ) {
                        left++;
                    }

                    while (
                        left < right &&
                        nums[right] === nums[right + 1]
                    ) {
                        right--;
                    }
                }
            }
        }
    }

    return result;
};

// 19. Remove Nth Node From End of List

var removeNthFromEnd = function(head, n) {
    const dummy = new ListNode(0, head);

    let fast = dummy;
    let slow = dummy;

    for (let i = 0; i <= n; i++) {
        fast = fast.next;
    }

    while (fast !== null) {
        fast = fast.next;
        slow = slow.next;
    }

    slow.next = slow.next.next;

    return dummy.next;
};