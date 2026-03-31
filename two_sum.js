var twoSum = function (nums, target) {
    const numSet = new Set(nums);
    for (let i = 0; i < nums.length; i++) {
			const diff = target - nums[i];
        if (numSet.has(diff) && nums.indexOf(diff) !== i) {
            return [i, nums.indexOf(target - nums[i])]
        }
    }
};

