<?php

// 1. Two Sum

class Solution {

    /**
     * @param Integer[] $nums
     * @param Integer $target
     * @return Integer[]
     */
    function twoSum($nums, $target) {
        $length = count($nums);

        for ($i=0; $i<$length;$i++){
            for ($j=$i+1; $j<$length; $j++){
                if($nums[$i] + $nums[$j] == $target ){
                    return[$i, $j];
                }
             }
        }
    }
}

// 3. Longest Substring Without Repeating Characters

class Solution {

    /**
     * @param String $s
     * @return Integer
     */
    function lengthOfLongestSubstring($s) {
         $left = 0;
        $maxLength = 0;
        $lastSeen = [];

        $length = strlen($s);

        for ($right = 0; $right < $length; $right++) {
            $char = $s[$right];

            if (isset($lastSeen[$char]) && $lastSeen[$char] >= $left) {
                $left = $lastSeen[$char] + 1;
            }

            $lastSeen[$char] = $right;

            $currentLength = $right - $left + 1;

            $maxLength = max($maxLength, $currentLength);
        }

        return $maxLength;
    }
}


// 4. Median of Two Sorted Arrays

class Solution {

    /**
     * @param Integer[] $nums1
     * @param Integer[] $nums2
     * @return Float
     */
    function findMedianSortedArrays($nums1, $nums2) {
         $merged = array_merge($nums1, $nums2);
        sort($merged);

        $length = count($merged);
        $middle = intdiv($length, 2);

        if ($length % 2 == 1) {
            return $merged[$middle];
        }

        return ($merged[$middle - 1] + $merged[$middle]) / 2;
    }
}


// 9. Palindrome Number

class Solution {

    /**
     * @param Integer $x
     * @return Boolean
     */
    function isPalindrome($x) {
        if($x<0){
            return false;
        }
        $original = (string)$x;
        $reversed = strrev($original);
        return $original === $reversed;
    }
}

// 20. Valid Parentheses

class Solution {

    function isValid($s) {
        $stack = [];
        $pairs = [
            ')' => '(',
            '}' => '{',
            ']' => '['
        ];
        
        for ($i=0; $i<strlen($s); $i++){
            $char = $s[$i];
            if (isset($pairs[$char])) {
                $topElement = array_pop($stack);
                if ($topElement !== $pairs[$char]) {
                    return false;
                }
            } else {
                array_push($stack, $char);
            }

        }
        return empty($stack);
    }
}


// 6. Zigzag Conversion

class solution{
    function convert($s, $numRows){

        if($numRows ==1 ||$numRows >= strlen($s)){
            return $s;
        }

        $rows = array_fill(0, $numRows, "");
        $currentRow =0;
        $direction = -1;

        for ($i=0; $i< strlen($s); $i++){
            $rows[$currentRow] .= $s[$i];

            if ($currentRow == 0){
                $direction =1;
            }elseif ($currentRow == $numRows -1){
                $direction = -1;
            }
            $currentRow += $direction;
        }
        return implode("", $rows);
    }
}

// 7. Reverse Integer


class Solution {
    function reverse($x) {
        $rev = 0;

        while ($x != 0) {
            $digit = $x % 10;
            $x = intdiv($x, 10);

            if ($rev > 214748364 || ($rev == 214748364 && $digit > 7)) {
                return 0;
            }

            if ($rev < -214748364 || ($rev == -214748364 && $digit < -8)) {
                return 0;
            }

            $rev = $rev * 10 + $digit;
        }

        return $rev;
    }
}

// 4139. Longest Subsequence With Prime Differences I

class Solution {

    function isPrime($num) {

        if ($num < 2) {
            return false;
        }

        for ($i = 2; $i * $i <= $num; $i++) {
            if ($num % $i == 0) {
                return false;
            }
        }

        return true;
    }

    function longestGoodSubsequence($nums) {

        $n = count($nums);

        $dp = array_fill(0, $n, 1);

        $answer = 1;

        for ($i = 0; $i < $n; $i++) {

            for ($j = 0; $j < $i; $j++) {

                $difference = $i - $j;

                if ($this->isPrime($difference)) {

                    $dp[$i] = max(
                        $dp[$i],
                        $dp[$j] + 1
                    );
                }
            }

            $answer = max($answer, $dp[$i]);
        }

        return $answer;
    }
}
