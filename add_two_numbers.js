/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

var addTwoNumbers = function(l1, l2) {
    const orig = new ListNode(0);
    let c = 0, pointer = orig;

    const shouldContinue = (l1, l2) => (l1?.val || l1?.next) || (l2?.val || l2?.next);

    while (shouldContinue(l1, l2)) {
        const s = (l1?.val ?? 0) + (l2?.val ?? 0) + c;
        pointer.val = s % 10;
        c = Math.floor(s / 10);

        l1 = l1?.next;
        l2 = l2?.next;

        if (shouldContinue(l1, l2)) {
            pointer.next = new ListNode(0);
            pointer = pointer.next;
        }
    }

    if (c) {
        pointer.next = new ListNode(c);
    }

    return orig;
};

