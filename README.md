# 🔁 Palindrome Checker

A simple web app built with **HTML, CSS, and JavaScript** that checks whether a given word or sentence is a **palindrome** — a text that reads the same backward as forward.

---

## 🚀 Features
- Check any word or sentence instantly  
- Ignores spaces, punctuation, and letter case  
- Shows color-coded results (green for palindrome, red for not)  
- Includes smooth fade-in animation for results  
- Works entirely in the browser — no backend needed  

---

## 💻 Technologies Used
- HTML  
- CSS  
- JavaScript  

---

## 🧠 How It Works
The main JavaScript function used in this project is `isPalindrome()`.

It takes user input, cleans it (by removing special characters and converting it to lowercase), and then compares it with its reversed version.

---

### 🔍 Main Method: `isPalindrome()`

**Here’s what happens:**
- The input text is converted to lowercase.  
- All non-alphanumeric characters (spaces, symbols, punctuation) are removed.  
- The cleaned string is compared with its reversed form.  
- If both match, it’s a palindrome; otherwise, it’s not.  

Example:  
- **Input:** `RaceCar` → **Output:** Palindrome ✅  
- **Input:** `Hello` → **Output:** Not a Palindrome ❌  

---

## ✨ Result Display
When the user clicks the “Check” button:
- The result text and color update dynamically.  
- A fade-in animation adds a smooth visual effect.  
- The input field resets automatically for the next check.  
