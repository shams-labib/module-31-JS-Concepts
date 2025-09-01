/**
 * 🔹 Falsy values কী?

👉 জাভাস্ক্রিপ্টে কিছু নির্দিষ্ট value আছে যেগুলো সবসময় false হিসেবে behave করে যখন condition এ যায়।

✔️ JS-এ মোট ৭টা falsy value আছে:

false

0 (zero)

-0 (negative zero)

0n (BigInt zero)

"" (empty string)

null

undefined

NaN
 *
🔹 Truthy values কী?

👉 যেকোনো value যা falsy না → automatically truthy।

মানে — সব value truthy, except ওই ৮টা falsy জিনিস।



*/ 


console.log(!!42);
console.log(!!'')